---
name: xezom-web-accessibility
description: Use when designing, building, styling, modifying or refactoring a website or web app interface, even when accessibility is never mentioned. Apply to ordinary web pages, components, navigation, forms and web UI source feedback. Use project context for short requests like “add a search field”. Skip backend-only, command-line and native-only changes.
---

# Build accessible web interfaces

Start with the person’s task before choosing the markup, component or event handler. Work within the requested change. For planning, explain the design and stop. For source-only feedback, describe likely effects and suggest a specific change without editing or running anything. For implementation, build accessibility into the first version.

## Choose the interaction

Identify where someone starts, what they need to find or operate, and what success or failure looks like. For example, “See prices” might lead to a page, while “Calculate price” acts on a choice. Decide which before writing a shared component. Consider how someone will find the choice by heading or control name, reach it without a pointer and tell what changed. Preserve working paths. For a small edit, apply this reasoning inline.

Use the existing project’s components when their rendered HTML supports the task. Target applicable [WCAG 2.2 Level A and AA criteria](https://www.w3.org/TR/WCAG22/). Check the relevant HTML and browser documentation when behavior is uncertain. Keep recommendations distinct from requirements.

## Build only what applies

- For a page or layout, use [semantic structure, headings and landmarks](references/structure.md). Match elements to meaning and fit the surrounding document.
- For controls, prefer native HTML before ARIA. Use [links, buttons, accessible names and visible form labels](references/controls.md) that preserve how the action works. Check the element a component actually renders.
- For styling, check [contrast and visible keyboard focus](references/appearance.md) in the changed states. Preserve useful browser defaults.

## Check the result

When permitted and available, try the changed path with disposable data. Reach the control by keyboard, check the visible indicator, operate it and confirm the intended result. Check a relevant boundary such as a second instance of the same field. For a fix, repeat the failing step after correction. Use the project’s existing checks when useful.

Report what changed, what you actually checked and the smallest remaining check. If the page cannot run, continue from source and leave behavior unverified. A source inference, automated result, browser accessibility tree and simulated preference each have different limits. Only describe speech, voice activation, braille or switch operation that someone actually observed, identifying the tested setup. Keep the handoff specific to the feature. Avoid site-wide audit, scoring or conformance claims.
