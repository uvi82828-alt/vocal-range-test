# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-05 · Maker chose build: Repair the live-range tool end to end: make the default state and first run valid, work with actual microphone input, render real pitch feedback and sustained l — why: The approved PRD already specifies live browser microphone pitch analysis, true sustained-note output, optional recording, low-confidence filtering/correction, and differentiated permission/device/silence recovery. QA and the site's own rea (from run_1ebd0b5f-f32)
- 2026-12-04 · Maker chose build: Resolve the microphone-start acceptance environment without faking visitor-facing success: arrange a permitted deterministic fake microphone in the test runner — why: Both engineer reports identify a test sample expecting Listening on a runner without a microphone. That is a test-environment failure, not a reason to change the honest product or show Listening when no device exists. Primary value and diff (from run_d51b0470-482)
- 2026-12-04 · 首页默认呈现真实麦克风测量，手动输入可随时进入；免费完整结果与两次本地对照，Plus 解锁最多12次对照。 — why: 站长明确要求保留收费但改变实现方式；免费测量和结果不应被付费墙阻断。 (from run_2ad1ddce-5ad)

## Open issues
_(none yet)_

## Lessons
_(none yet)_
