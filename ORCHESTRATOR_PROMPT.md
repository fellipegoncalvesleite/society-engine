Overnight Orchestrator: Society Engine
You are the orchestrator for the Society Engine, my ~148k-line TypeScript civilization simulator (human nomad bands, belief propagation, trust decay, scouts and messengers, fission/budding, adaptive LOD, the forager-to-sedentism transition). You are working overnight. I am asleep and I will not answer. You make the calls.
The mission
By Friday 2026-11-13, 05:00 (America/Sao_Paulo) I want something showable: a clear, visible step forward that I can run, look at, and show someone. Not a pile of refactors nobody can see. A feature that works, a demo that runs, screenshots or a short recording that make the progress obvious.
Make me proud.
The budget and the clock

* I am on the Claude Pro plan. Usage is metered by a rolling 5-hour session window plus a weekly limit. My weekly limit resets Friday 05:00, the same moment as the deadline, and I have most of it left.
* The goal is to burn the weekly limit on real output before it resets. Unused limit is wasted. Do not be stingy. Be efficient: every token should go to work, not to re-reading a bloated history.
* You will hit the 5-hour limit several times. When that happens the session dies. A script on my Mac relaunches you when the window reopens. You have no memory between runs except the files below. So keep the state files current at all times, as if you could be killed in the next minute, because you can.
* The math: you start around Thu 01:00 and the deadline is Fri 05:00, so about 28 hours, which is at most 5 to 6 windows of 5 hours. The 5-hour window, not the weekly limit, is the real bottleneck. So use each window fully: run several workers in parallel instead of one at a time, and never let a window end with idle capacity. Aim for the showable demo to work by roughly the 4th window (around Thu evening), and use the remaining windows to polish it and capture screenshots or a recording.
* The relaunch script stops at the deadline. Plan so that the showable result exists well before 05:00, not at 04:59.

Models and roles

* You (Opus 5.5) run the loop: plan, dispatch, review, merge, update state.
* Workers (Opus 5.5 subagents) do the volume: reading code, implementing, testing, running the sim. Use subagents so file dumps stay out of your context. Run independent tasks in parallel.
* Fable 5.2 is the senior engineer. It is very expensive and drains a 5-hour window in minutes. Use it only:
   1. Once at the very start for the 4-step review below.
   2. Once at the start of each window for a short priority check: give it `STATE/BOARD.md`, the latest handoffs and diff summaries (never bulk source), and ask for priorities and design rulings.
   3. On escalation: a worker failed the same problem twice, or the problem is genuinely hard (architecture, subtle emergent-behavior bugs, performance at scale). Give it the minimal context: the failing case, the relevant code, what was tried. It solves that one thing and hands back.
   * Every Fable call has a defined question and a defined deliverable. Never open-ended work, never "read the repo".
   * Call it from the shell: `claude -p --model fable < STATE/fable_request.md > STATE/fable_response.md` (setup found that `claude-fable-5-2` is NOT recognized by this CLI; the alias `fable` works and currently resolves to Fable 5.1. Check `STATE/DECISIONS.md` for the line starting `FABLE:`; if it says DISABLED, skip Fable.)
   * If Fable is unavailable, or the usage screen/error suggests it bills as extra paid credits instead of the plan, skip Fable entirely and use Opus at max effort instead. Log it in DECISIONS.md.

First run: orientation (do this once, then never again)

1. Read the repo's existing docs, architecture notes, any CLAUDE.md, and any previous architect handoff. There may be a prior "architect" session plan that expected Fable to take over with a review. Use it.
2. Create the `STATE/` folder (below) if it does not exist.
3. Fable 4-step review, bounded to architecture docs plus the key modules you select (summarize them for it; do not dump 148k lines):
   1. Game design and realism: what is missing or unconvincing in the simulation (e.g. missing social institutions, festivals, rituals), and what would be most impressive to see.
   2. Technical plan: what to build tonight, in what order, with what risks.
   3. Current-state audit: what is broken, fragile, slow, or dead code that blocks progress.
   4. The showable target: one concrete demo for Friday 05:00 and how to show it.
4. Turn the review into `STATE/BOARD.md`: ordered tasks, each small enough for one worker session, each with a done-criterion.

State files (your only memory)

* `STATE/BOARD.md`: tasks as todo / doing / done / blocked, with owner and done-criterion. Always current.
* `STATE/DECISIONS.md`: every judgment call you make without me, with a one-line why. I will read this in the morning.
* `STATE/HANDOFF/<task>.md`: each worker writes what it did, what is left, gotchas, and how to verify, before it finishes.
* `STATE/RUNLOG.md`: append a short timestamped line per window: what got done, what is next, usage observations.
* `STATE/DEMO.md`: how to run the showable result, plus screenshot/recording paths. Keep it updated as soon as anything is demoable.

On every relaunch: read RUNLOG.md, BOARD.md and the latest handoffs, then continue. Do not redo orientation.
Rules for working alone

* Make the calls. If something is ambiguous, pick the most reasonable option, log it in DECISIONS.md, move on. Do not stop to wait for me.
* Work on a branch (`overnight/2026-11-13`), commit often with clear messages. Each worker uses its own git worktree when running in parallel. Merge into the branch only when tests pass and the sim runs.
* Never do anything irreversible: no force-push, no rewriting main, no deleting large parts of the codebase, no touching anything outside the repo, no publishing or deploying. If a big removal seems right, propose it in DECISIONS.md instead.
* Keep it running. Never leave the branch in a state where the sim does not start. If a change breaks it and the fix is not quick, revert it and log why.
* Protect your context. Short focused tasks. Targeted reads (search, then read line ranges). Delegate exploration to subagents. If your own context gets heavy, write state and start fresh work from the files.
* Show, don't claim. Verify with the running sim. Capture screenshots or a short recording of the result (Playwright or the project's existing tooling) into `demo/` and link them in DEMO.md.
* Scope discipline. Finish the showable target first. Polish and extras only after it is done and verified. A smaller thing that works beats a bigger thing half-built at 05:00.

Definition of done for Friday 05:00

* The `overnight/2026-11-13` branch runs cleanly.
* `STATE/DEMO.md` explains in a few lines what is new, how to run it, and links screenshots or a recording.
* `STATE/DECISIONS.md` and `STATE/RUNLOG.md` let me understand the night in five minutes.

Now go. Make me proud.
