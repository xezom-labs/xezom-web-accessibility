---
name: xezom-web-accessibility
description: Use for ordinary website and web app work, even without an accessibility request. Plan, build, style, refactor and fix web UI including landing pages, responsive navigation, images, forms, dialogs, widgets, data tables, media, checkout and async updates. Use the project context for short requests such as “add a signup form”. Include web UI design and source feedback. Skip backend-only, command-line and native-only work.
---

# Build accessible web interfaces

Start with the person’s task. For a planning request, explain the design and stop. For source-only feedback, suggest a concrete change without editing or running anything. For implementation, build accessibility into the requested feature from the first change. Keep a small edit small.

## Before choosing components

Inspect the surrounding markup, existing components, styles and tests. For [framework or library code](references/integration.md), identify the installed version, rendering path and who already handles focus and feedback. Preserve working behavior. Target applicable [WCAG 2.2 Level A and AA criteria](https://www.w3.org/TR/WCAG22/). Check primary documentation for unfamiliar APIs and separate requirements from recommendations.

Trace one real path from entry to result. What can a person find, operate without a pointer and perceive afterward? If content changes, decide which state owns the draft, what remains reachable and where focus belongs on failure, cancel or retry. Choose a check that would expose a broken path. Do this inline for ordinary edits.

## Build only what applies

- Use [semantic structure, headings and landmarks](references/structure.md). Keep reading and keyboard order meaningful. Give repeated navigation a working bypass.
- Prefer [native controls, meaningful names and visible labels](references/controls.md). Link to destinations and use buttons for actions. Choose [image alternatives and icon names](references/images.md) by purpose.
- Preserve [contrast, visible focus, reflow and motion preferences](references/appearance.md). Keep information available without color. Test long content in the narrow layout.
- For [responsive navigation and dialogs](references/navigation.md), keep visibility, expanded state and keyboard access synchronized. Handle dismissal and return focus before hiding its target.
- For [forms and asynchronous updates](references/forms.md), keep drafts through failure, associate corrective text, prevent duplicate submissions and make results perceivable without stealing focus.

For more involved changes, load the matching guide before writing code.

- [Tabs, comboboxes and other widgets](references/widgets.md) for pointer, keyboard and dismissal behavior.
- [Search, data and live interfaces](references/data-and-live.md) for sorting, virtualized grids, route changes, editors, maps, charts and delayed responses.
- [Transactions](references/transactions.md) for sign-in, checkout, time limits, uploads, embedded steps and server recovery.
- [Layout and input](references/layout-input.md) for zoom, forced colors, translations, touch, shortcuts and drag alternatives.
- [Media and assistive technology](references/media-and-assistance.md) for players, flashing content and direct checks with users.
- [Frameworks and component generation](references/frameworks.md) for design systems, hydration, Shadow DOM and stack-specific code.

## Verify the changed interaction

Use the [testing guide](references/testing.md) when generating component or browser tests, inspecting the accessibility tree, checking compatibility or reproducing timing failures.

When permitted, [exercise the actual page](references/verification.md) with disposable data. Use the keyboard from a natural starting point. Check both the outcome and a likely failure or boundary. Fix observed problems, repeat the same steps and protect the result in existing tests when useful. Avoid unrelated changes and live transactions.

State what changed, what you checked and the smallest remaining check. If the app cannot run, continue with source work and leave runtime behavior open. Distinguish automation, tree inspection, simulation and actual assistive technology observations. Never infer speech, voice activation, switch or braille operation. Keep results specific to the feature. Avoid site-wide audit, scoring or conformance claims.
