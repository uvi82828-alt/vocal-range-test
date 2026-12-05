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
- 2026-12-05 · Maker chose build: Repair the live-range tool on the actual visitor path and correct the example/default state: reproduce from a running preview in Chromium and WebKit, investigat — why: The approved PRD/tool spec already correctly requires live in-browser microphone analysis, valid initial state, real sustained-note output, optional recording, filtering/correction and differentiated recovery; changing the product plan woul (from run_8187d7d5-3dd-infra-qa)
- 2026-12-05 · Maker chose build: Repair the live-range tool end to end: make the default state and first run valid, work with actual microphone input, render real pitch feedback and sustained l — why: The approved PRD already specifies live browser microphone pitch analysis, true sustained-note output, optional recording, low-confidence filtering/correction, and differentiated permission/device/silence recovery. QA and the site's own rea (from run_1ebd0b5f-f32)
- 2026-12-04 · Maker chose build: Resolve the microphone-start acceptance environment without faking visitor-facing success: arrange a permitted deterministic fake microphone in the test runner — why: Both engineer reports identify a test sample expecting Listening on a runner without a microphone. That is a test-environment failure, not a reason to change the honest product or show Listening when no device exists. Primary value and diff (from run_d51b0470-482)
- 2026-12-04 · 首页默认呈现真实麦克风测量，手动输入可随时进入；免费完整结果与两次本地对照，Plus 解锁最多12次对照。 — why: 站长明确要求保留收费但改变实现方式；免费测量和结果不应被付费墙阻断。 (from run_2ad1ddce-5ad)

## Open issues
- 2026-12-05 · QA keeps finding: route-1:jtbd-e2e-failed:tool-spec:live-range:tool-default-input-error:live-range:the example the tool opens with () ends in an error on the first click; make the prefilled values valid input for this to — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_8187d7d5-3dd-infra-qa)
- 2026-12-05 · QA keeps finding [step.permission]: qa-agent:/: [launch tool] [done D01] The live microphone path fails immediately instead of listening: after clicking “Start singing,” status says “No microphone found. Connect a microp — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_8187d7d5-3dd-infra-qa)
- 2026-12-05 · QA keeps finding: real-use-run:live-range: the tool showed its error state 0.6 s after the start with its inputs, in Chromium — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_8187d7d5-3dd-infra-qa)
- 2026-12-05 · QA keeps finding: real-use-control:live-range:make-a-recording-optional-no-recordingma: the tool showed its error state after the change (the page answered 0 s after the change), in Chromium — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_8187d7d5-3dd-infra-qa)

## Lessons
_(none yet)_
