# Changelog

## 0.3.0-rc.1 — 2026-12-18

- Keep keyboard focus on Save when someone leaves and returns before a pickup error arrives.
- Prevent horizontal overflow at narrow widths with enlarged and spaced text. Show the complete price list if the calculator script cannot run.
- Add implementation and verification guides for widgets, forms, data, media, adaptive layouts and framework integrations.
- Add a progressively enhanced class schedule and test server-rendered form recovery, stale search results, keyboard interaction and selected accessibility rules.

The schedule and booking tests ran in Playwright Chromium, Firefox and WebKit. Direct assistive technology checks and host-specific framework trials remain open.

## 0.2.0-rc.2 — 2026-12-15

- Install the skill in one command for Codex, Claude Code or GitHub Copilot CLI. Verified the installed instructions, guides, examples and agent metadata in isolated projects with skills CLI 1.11.0. This packaging check does not establish automatic selection or task completion.
- Find first contributions and testing requests from the README.
- Explain how to install and invoke the agent skill, with a walkthrough of a pickup form that keeps the customer’s entries after an error.

## 0.2.0-rc.1 — 2026-12-15

- Plan accessible interactions in the existing stack and check the rendered result. Includes guidance for image alternatives, SVGs, keyboard traversal, reflow, touch targets and reduced motion.
- Build responsive navigation with a skip link, keep focus through breakpoint changes and restore it on dialog dismissal.
- Preserve input on rejection or temporary failure, connect errors to their fields, communicate pending and saved states and guard against duplicate submissions.
- Try the local pickup example and run its Chromium regressions alongside the calculator tests. The demo simulates service responses. Actual zoom, other browser engines and assistive technology behavior remain unverified.

## 0.1.0-rc.1 — 2026-12-15

First public release candidate of Xezom Web Accessibility.

- Plan how someone will use the feature before choosing components.
- Build semantic HTML with meaningful headings and landmarks.
- Choose native controls before ARIA, preserve accessible names, distinguish links from buttons and connect visible form labels.
- Check contrast and preserve visible keyboard focus.
- Try the bakery and calculator examples with the included Chromium tests. Use the evaluation scenarios to check assistant selection and behavior.

Local trials covered Codex CLI 0.177.4 planning, backend exclusion and source-only feedback. The examples ran in Chromium at 360 and 1280 CSS pixels. Other assistants, browser engines and direct assistive technology use remain unverified. This candidate covers selected development decisions and makes no conformance claim.
