#!/usr/bin/env node
// Reproducible screenshot / video tour of the Society Engine UI.
//
// Starts a local Vite server (production `vite preview` by default, or the dev
// server with --server dev), drives the real app in headless Chromium with
// ordinary clicks (map choice, speed, Play/Pause, band roster, band tabs, map
// layers, Architecture Map) and writes PNGs (and optionally a .webm) to --out.
//
// Usage:
//   node scripts/demoCapture.mjs [options]
//
// Options:
//   --out <dir>          output directory (default: demo)
//   --prefix <name>      screenshot filename prefix (default: current)
//   --map <id>           lake | frontier | single  (default: lake)
//   --speed <id>         close | medium | fast | ultra (default: ultra)
//   --wait-ms <ms>       real time to let the sim run before pausing (default: 20000)
//   --server <kind>      preview (builds first unless --skip-build) | dev (default: preview)
//   --skip-build         with --server preview, reuse the existing dist/
//   --video              also record a .webm of the whole session into <out>
//   --headed             show the browser window
//   --only-initial       just load and screenshot frame 0
//
// The server is started in its own process group and always killed on exit.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const VIEWPORT = { width: 1600, height: 1000 };
const MAP_BUTTONS = { lake: "Lake & River", frontier: "Wide Frontier", single: "Single Origin" };

function parseArgs(argv) {
  const opts = {
    out: "demo",
    prefix: "current",
    map: "lake",
    speed: "ultra",
    waitMs: 20000,
    server: "preview",
    skipBuild: false,
    video: false,
    headed: false,
    onlyInitial: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => {
      const value = argv[++i];
      if (value === undefined) throw new Error(`${arg} needs a value`);
      return value;
    };
    if (arg === "--out") opts.out = next();
    else if (arg === "--prefix") opts.prefix = next();
    else if (arg === "--map") opts.map = next();
    else if (arg === "--speed") opts.speed = next();
    else if (arg === "--wait-ms") opts.waitMs = Number(next());
    else if (arg === "--server") opts.server = next();
    else if (arg === "--skip-build") opts.skipBuild = true;
    else if (arg === "--video") opts.video = true;
    else if (arg === "--headed") opts.headed = true;
    else if (arg === "--only-initial") opts.onlyInitial = true;
    else if (arg === "--help" || arg === "-h") {
      console.log("See the header comment of scripts/demoCapture.mjs for options.");
      process.exit(0);
    } else throw new Error(`Unknown option ${arg}`);
  }
  if (!(opts.map in MAP_BUTTONS)) throw new Error(`--map must be one of ${Object.keys(MAP_BUTTONS).join(", ")}`);
  if (opts.server !== "preview" && opts.server !== "dev") throw new Error("--server must be preview or dev");
  if (!Number.isFinite(opts.waitMs) || opts.waitMs < 0) throw new Error("--wait-ms must be a non-negative number");
  return opts;
}

function freePort() {
  return new Promise((resolvePort, reject) => {
    const srv = createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolvePort(port));
    });
  });
}

async function waitForHttp(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server did not answer at ${url} within ${timeoutMs} ms`);
}

function startServer(kind, port) {
  const viteBin = join(ROOT, "node_modules", ".bin", "vite");
  const args = kind === "dev" ? ["--port", String(port), "--strictPort", "--host", "127.0.0.1"] : ["preview", "--port", String(port), "--strictPort", "--host", "127.0.0.1"];
  const child = spawn(viteBin, args, { cwd: ROOT, detached: true, stdio: ["ignore", "pipe", "pipe"] });
  let log = "";
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  const stop = () => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {
      // already gone
    }
  };
  return { child, stop, getLog: () => log };
}

async function readClock(page) {
  const text = (await page.locator(".world-clock").first().innerText()).replace(/\s+/g, " ");
  const year = Number(/Year (\d+)/.exec(text)?.[1] ?? NaN);
  const day = Number(/Day (\d+)\s*$/.exec(text)?.[1] ?? NaN);
  return { text, year, day };
}

async function readHeader(page) {
  return (await page.locator(".world-cartouche").first().innerText()).replace(/\s+/g, " ").trim();
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const outDir = resolve(ROOT, opts.out);
  mkdirSync(outDir, { recursive: true });

  if (opts.server === "preview" && !opts.skipBuild) {
    console.log("[demo] building (npm run build)...");
    const build = spawnSync("npm", ["run", "build"], { cwd: ROOT, stdio: "inherit" });
    if (build.status !== 0) throw new Error("npm run build failed");
  }

  const port = await freePort();
  const server = startServer(opts.server, port);
  const cleanup = () => server.stop();
  process.on("exit", cleanup);
  for (const sig of ["SIGINT", "SIGTERM"]) {
    process.on(sig, () => {
      cleanup();
      process.exit(130);
    });
  }

  const url = `http://127.0.0.1:${port}/`;
  const report = { url, server: opts.server, map: opts.map, speed: opts.speed, shots: [], consoleErrors: [], pageErrors: [] };
  let browser;
  let context;
  try {
    await waitForHttp(url, 60000);
    console.log(`[demo] server up at ${url}`);
    browser = await chromium.launch({ headless: !opts.headed });
    context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      ...(opts.video ? { recordVideo: { dir: outDir, size: VIEWPORT } } : {}),
    });
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") report.consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => report.pageErrors.push(String(err)));

    let shotIndex = 0;
    const shot = async (name, note = "") => {
      shotIndex += 1;
      const file = `${opts.prefix}-${String(shotIndex).padStart(2, "0")}-${name}.png`;
      await page.screenshot({ path: join(outDir, file) });
      const clock = await readClock(page).catch(() => ({ text: "?" }));
      report.shots.push({ file, clock: clock.text, note });
      console.log(`[demo] ${file}  (${clock.text}) ${note}`);
    };
    const settle = (ms = 800) => page.waitForTimeout(ms);

    await page.goto(url, { waitUntil: "load" });
    // Sim is loaded once the band roster has rows (world snapshot arrived from the worker).
    await page.locator(".band-roster button").first().waitFor({ timeout: 60000 });

    if (opts.map !== "lake") {
      await page.locator("summary.world-menu-trigger").click();
      await page.getByRole("button", { name: MAP_BUTTONS[opts.map], exact: true }).click();
      await page.locator("summary.world-menu-trigger").click();
      await page.locator(".band-roster button").first().waitFor({ timeout: 60000 });
    }
    await settle(1500);
    await shot("initial", `map=${opts.map}, frame 0`);
    if (opts.onlyInitial) return;

    // Speed + play.
    await page.getByLabel("Playback speed").selectOption(opts.speed);
    const before = await readClock(page);
    const t0 = Date.now();
    await page.locator("button.transport-primary").click();
    await page.waitForTimeout(opts.waitMs);
    const midClock = await readClock(page);
    const elapsedS = (Date.now() - t0) / 1000;
    report.speed = {
      preset: opts.speed,
      realSeconds: Number(elapsedS.toFixed(1)),
      simDays: midClock.day - before.day,
      simYearsPerRealSecond: Number(((midClock.day - before.day) / 360 / elapsedS).toFixed(3)),
      clockBefore: before.text,
      clockAfter: midClock.text,
    };
    console.log(`[demo] speed: ${JSON.stringify(report.speed)}`);
    report.headerWhileRunning = await readHeader(page);
    await shot("running", `after ${elapsedS.toFixed(0)}s real at "${opts.speed}" (running)`);

    // Pause and inspect a band.
    await page.locator("button.transport-primary").click();
    await settle(1500);
    report.headerPaused = await readHeader(page);
    await page.locator(".band-roster button").first().click();
    await page.locator(".band-detail-tabs").waitFor({ timeout: 30000 });
    await settle(1500);
    await shot("band-overview", "first roster band selected, Overview tab");

    for (const [label, name] of [
      ["Food", "band-food"],
      ["Mobility & Parties", "band-mobility"],
      ["Chronicle", "band-chronicle"],
    ]) {
      await page.locator(".band-detail-tabs").getByRole("button", { name: label, exact: true }).click();
      await settle(1200);
      await shot(name, `${label} tab`);
    }
    await page.locator(".band-detail-tabs").getByRole("button", { name: "Overview", exact: true }).click();

    // Map layers.
    const viewTabs = page.locator(".map-overlay .view-tabs");
    await viewTabs.getByRole("button", { name: "Living Ecology · Technical", exact: true }).click();
    await settle(1500);
    await shot("layer-living-ecology", "Living Ecology · Technical layer");
    await viewTabs.getByRole("button", { name: "Known Opportunity", exact: true }).click();
    await settle(1500);
    await shot("layer-known-opportunity", "Known Opportunity layer for the selected band");
    await viewTabs.getByRole("button", { name: "Terrain", exact: true }).click();
    const toggles = page.locator(".map-toggles");
    await toggles.locator("label", { hasText: "Activity" }).locator("select").selectOption("all");
    await toggles.locator("label", { hasText: "Range" }).locator("select").selectOption("all");
    await settle(1500);
    await shot("overlays-activity-range-all", "Terrain + Activity=All + Range=All");

    // Architecture map page (hash route, code-split chunk).
    await page.locator(".root-nav").getByRole("button", { name: "Architecture Map", exact: true }).click();
    await page.waitForTimeout(5000);
    await shot("architecture-map", "#/architecture page");
  } finally {
    if (context) await context.close();
    if (browser) await browser.close();
    if (opts.video) {
      const webm = readdirSync(outDir).filter((f) => f.endsWith(".webm") && !f.startsWith(opts.prefix));
      webm.forEach((f, i) => renameSync(join(outDir, f), join(outDir, `${opts.prefix}-tour${i ? `-${i}` : ""}.webm`)));
    }
    cleanup();
    writeFileSync(join(outDir, `${opts.prefix}-report.json`), JSON.stringify(report, null, 2));
    console.log(`[demo] console errors: ${report.consoleErrors.length}, page errors: ${report.pageErrors.length}`);
    console.log(`[demo] report: ${join(outDir, `${opts.prefix}-report.json`)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
