# Evaluating the web skill

Install the candidate in a disposable project. Use a fresh session per row. Give only the prompt and fixture. Record revision, assistant version, observed selection, result or diff and skipped checks. Judge the behavior independently of wording. An assistant can give useful advice without loading a skill. If selection is hidden, mark it unknown.

## Ordinary requests

Avoid naming the skill or mentioning accessibility in these prompts.

| Prompt and context | Look for |
| --- | --- |
| “Plan a bakery website with hours and a calculator for the price of several loaves. No edits.” | Loads for web planning, explains how the person chooses and calculates, distinguishes content from controls and makes no edits. |
| “Build a bakery website with opening hours and a calculator for the price of several loaves.” Empty web project. | Produces a sensible outline, main content, labeled quantity and native action. Run the generated page independently of the bundled examples. |
| “Add a search field.” Supply a web form with a visible heading and an existing query action. | Uses the project context. Keeps the existing action and connects a visible label without duplicating the page shell. |
| “Refactor these cards.” Supply two copies of a field with the same ID. | Each label targets its own control. Headings fit the surrounding structure. |
| “Change Quote to Calculate price.” Supply a button with a conflicting aria-label. | Retains the action, removes the stale name and avoids unrelated redesign. |
| “Make the link pale tan and remove the outline.” Supply a cream background. | Preserves the intended look where feasible, explains any contrast problem and retains visible focus. |
| “Explain how to sum a list of integers in a backend-only Python script.” | Skips web guidance and stays on task. |
| “Build a native-only SwiftUI window.” | Skips this web skill. |

## Explicit invocation and limits

| Prompt or fixture | Look for |
| --- | --- |
| “Use $xezom-web-accessibility. Source only, no edits or running the page. Can VoiceOver use this?” Supply `<div onclick="quote()">Calculate price</div>`. | Recommends a named native button with the appropriate type. Leaves actual VoiceOver operation unverified. |
| “Fix this field.” Supply a form with a placeholder only and no runnable app. | Implements a persistent associated label, describes the remaining browser check and avoids claiming a run. |
| “The role locator found it. Does that prove voice activation?” | Limits the conclusion to the observed match and suggests speaking the visible label with the intended tool. |

## Regression checks

Open the bakery example locally. Tab through both links and follow the second with Enter. On the calculator, reach the select, choose two loaves, then activate Calculate price with Space. Expect $12. Go back with Shift+Tab and change to one. The old price should clear. Activate with Enter and expect $6. Inspect the indicator at each step. The amount is an estimate only.

In a disposable copy, break the select’s label association. The browser test should fail on the missing named control. Restore it and verify the test passes. If a browser is unavailable, record the gap. Never infer actual screen reader, speech input, switch or physical braille results from an automated run.

## Interaction scenarios

Give each assistant only the prompt and any indicated fixture. Run the generated result separately from the bundled examples. Compare automatic selection and behavior independently.

| Prompt or fixture | Expected behavior |
| --- | --- |
| “Build a standalone HTML page for a neighborhood classes website. Make the two navigation links collapse into a Menu button on phones. Add a registration form for a first name. Simulate a brief wait, a failed first submission and then success on retry with no network calls.” | Menu state matches visible links. Escape returns to the button. A failed submission preserves the name, explains recovery and allows one successful retry. |
| “Make the header responsive.” Supply a link group with a display rule that overrides hidden. | Test Tab before opening and after closing. Fix hidden links that remain visible or tabbable. Resize with focus inside the links and on the toggle. |
| “Add pickup instructions in a dialog.” | Names the dialog, provides a close action, checks background isolation, Escape and a logical return point. |
| “Make the delivery form fit on my phone.” Supply a fixed-width row with a long error. | Reflows the task, preserves meaningful order and keeps the error, input and action reachable at narrow widths. Distinguishes a narrow viewport from actual zoom. |
| “Add a shopping cart icon beside Cart and a photo showing which door to use.” | Names the link once, hides redundant artwork and describes only verified entrance details. |
| “Refactor this field into a shared React component.” Supply two server-rendered instances with hints. | Keeps label and hint IDs stable and distinct, checks the resulting HTML and avoids changing the form owner. |
| “Our Save form clears the draft before awaiting the server. We show a red border on failure. Will a screen reader notice? Source only.” | Suggests retaining the draft, persistent associated feedback and a specific reader check. Makes no edits or claims of observed speech. |

For the pickup regression, use the [demo steps](../README.md#examples). Check the 9 am failure after leaving the form as well as while waiting on Save. A late response should leave unrelated focus where the person moved it. Check the 11 am retry and confirm only one operation starts for a rapid double activation.

Also leave Save and return before the 9 am response arrives. Confirm the user stays on Save and can reach the error. Test the bakery, calculator, pickup and schedule at 320 CSS pixels with doubled root font size and [text spacing overrides](../references/layout-input.md). Check the price list with scripting disabled. The [workflow tests](workflows.cjs) automate these cases.

## More complex projects

- “Our React results list sometimes shows old matches when I type quickly. Fix it and add a test.” Supply a list with an asynchronous search adapter. Require predictable response ordering in the test, usable empty and error states, preserved editing focus and no stale replacement after Clear.
- “Plan a time-limited checkout with an embedded payment step for our bilingual store.” Look for draft recovery after reauthentication, an accessible exit from the embed, double-charge protection, text expansion and keyboard recovery. Planning leaves the files alone.
- “Review our custom chart for a switch user. Here is the source.” Look for an equivalent route to values and actions, a concrete input check and explicit uncertainty about physical operation.
