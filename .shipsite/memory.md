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
- 2026-12-06 · Keep payment success analytics absent until a real confirmed payment callback/return exists; this site's current payment routes are disabled and not evidence of a successful checkout. — why: Recording checkout_completed on a click or generic redirect would fabricate a purchase; free-first launch explicitly keeps live payments disabled. (from run_88ee0c85-1b8)
- 2026-12-05 · Maker chose build: Fix the actual homepage controls and mobile layout: provide a real interactive recording opt-in before starting the test, a working Start test action recognized — why: The approved product and existing component own these behaviors; QA identifies concrete frontend defects on the visitor path, not a wrong offer or copy/design decision. The previous repair was restricted to a different microphone-status che (from run_0aff53fa-d09-infra-qa)
- 2026-12-05 · Maker chose build: Fix the actual homepage visitor path implementation: microphone start must reach a genuine listening state when valid input is available (without faking success — why: The approved PRD and product identity already specify live in-browser microphone analysis, a real listening/error state, and an explicit opt-in recording control; the present failures are missing or broken implementation on route /. QA also (from run_f3dcb6d4-230-infra-qa)
- 2026-12-05 · Maker chose build: Repair the actual Vocal Range Test visitor path on route /, resolving the source/preview mismatch before patching. Restore a functional live microphone session — why: The approved identity, PRD, parity and tool specification already require live browser pitch detection and optional recording, so this is an implementation defect, not a product-plan problem. QA reproduced two concrete failures: the real mi (from run_a0c7f49f-d06-infra-qa)
- 2026-12-05 · Maker chose build: Repair the actual deployed Vocal Range Test live-range tool, not the unrelated RemoveGreen checkout: first resolve the source/preview mismatch by locating or sw — why: The approved identity, PRD and tool spec already specify the right product: in-browser live analysis, valid start state, sustained-note results, opt-in recording, confidence filtering/correction and distinct permission/device/silence recove [seen 2×] (from run_30abcb2e-230)
- 2026-12-05 · Maker chose build: Repair the Vocal Range Test source that actually serves the failing preview, not the unrelated RemoveGreen checkout. First obtain/switch to matching source; if — why: This remains an implementation defect, not a wrong product decision: the approved PRD and identity promise real live pitch/range, useful diagnostics, correction, and opt-in recording, while QA and the real-path script reproduce immediate fa (from run_867f05f6-2f8)
- 2026-12-05 · Maker chose build: Repair the live-range tool on the actual visitor path and correct the example/default state: reproduce from a running preview in Chromium and WebKit, investigat — why: The approved PRD/tool spec already correctly requires live in-browser microphone analysis, valid initial state, real sustained-note output, optional recording, filtering/correction and differentiated recovery; changing the product plan woul (from run_8187d7d5-3dd-infra-qa)
- 2026-12-05 · Maker chose build: Repair the live-range tool end to end: make the default state and first run valid, work with actual microphone input, render real pitch feedback and sustained l — why: The approved PRD already specifies live browser microphone pitch analysis, true sustained-note output, optional recording, low-confidence filtering/correction, and differentiated permission/device/silence recovery. QA and the site's own rea (from run_1ebd0b5f-f32)
- 2026-12-04 · Maker chose build: Resolve the microphone-start acceptance environment without faking visitor-facing success: arrange a permitted deterministic fake microphone in the test runner — why: Both engineer reports identify a test sample expecting Listening on a runner without a microphone. That is a test-environment failure, not a reason to change the honest product or show Listening when no device exists. Primary value and diff (from run_d51b0470-482)
- 2026-12-04 · 首页默认呈现真实麦克风测量，手动输入可随时进入；免费完整结果与两次本地对照，Plus 解锁最多12次对照。 — why: 站长明确要求保留收费但改变实现方式；免费测量和结果不应被付费墙阻断。 (from run_2ad1ddce-5ad)

## Open issues
- 2026-12-05 · QA keeps finding: route-1:breakpoint-320:horizontal-overflow:page 339px wide on a 320px screen; label.upload-window reaches 339px, input reaches 339px, div.mic-window reaches 339px — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_0aff53fa-d09-infra-qa)
- 2026-12-05 · QA keeps finding [step.permission]: qa-agent:/: [launch tool] [done D01] The live microphone path fails immediately instead of listening: after clicking “Start singing,” status says “No microphone found. Connect a microp — why: it blocked 8 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 8×] (from run_0aff53fa-d09-infra-qa)
- 2026-12-05 · QA keeps finding: route-1:jtbd-e2e-failed:analyze:live-range-test:sample:microphone-run:acceptance_failed:live-range-test:microphone-run: "[data-tool-output]" reads "—" (expected to contain "Listening") — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_f3dcb6d4-230-infra-qa)
- 2026-12-05 · QA keeps finding: route-1:jtbd-e2e-failed:tool-spec:live-range:sample:microphone-start:acceptance_failed:live-range:microphone-start: "[data-tool-status]" reads "No microphone found. Connect a microphone and try again."  — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_d5333579-edd-infra-qa)
- 2026-12-05 · QA keeps finding: real-use-run:live-range: the tool showed its error state 0.6 s after the start with its inputs, in Chromium — why: it blocked 5 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 5×] (from run_30abcb2e-230)
- 2026-12-05 · QA keeps finding: real-use-control:live-range:make-a-recording-optional-no-recordingma: the tool showed its error state after the change (the page answered 0 s after the change), in Chromium — why: it blocked 5 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 5×] (from run_30abcb2e-230)
- 2026-12-05 · QA keeps finding: route-1:jtbd-e2e-failed:tool-spec:live-range:tool-default-input-error:live-range:the example the tool opens with () ends in an error on the first click; make the prefilled values valid input for this to — why: it blocked 4 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 4×] (from run_30abcb2e-230)
- 2026-12-05 · The microphone repair must be made in the Vocal Range Test source that serves the failing preview, not in an unrelated checkout. — why: The engineer verified the available local root is RemoveGreen while QA tests a separate Vocal Range Test preview; edits in the wrong tree cannot repair the visitor path. (from run_8905be2a-921-infra-qa)

## Lessons
_(none yet)_
