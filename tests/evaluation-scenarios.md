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
