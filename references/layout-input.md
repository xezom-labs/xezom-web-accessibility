# Layout, language and input

## Begin with the document

Set the actual page language on `html` and mark meaningful changes in passages with `lang`. Check [language of parts](https://www.w3.org/TR/WCAG22/#language-of-parts) exceptions for names, technical terms and adopted words. Give every route a distinct purpose-first title and matching primary heading. Update an error page’s title to identify the problem. Check the browser’s tab list and history after navigating both ways.

Set `dir` from the writing direction independently of language. Use logical spacing, `dir="auto"` or `bdi` for unknown names, and isolate codes within translated sentences. Localize control text and accessible names together. Format counts with locale-aware plural rules. Keep DOM order meaningful when mirroring layout. Try zero, one, two and many results, a long German label, Arabic plus a Latin order number, duplicate names and multiline errors. Check punctuation and keyboard order in context.

## Stress the rendered surface

- In addition to [reflow and resizing](appearance.md), apply [text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) together where the language and script use these properties. Test 1.5 line height, paragraph spacing of 2 times font size, 0.12em letter spacing and 0.16em word spacing. Look for loss of content, overlap or clipped actions. These are override checks, not mandatory default styles.
- At real browser zoom, test 200% text and a 1280 CSS pixel starting width at 400% zoom. Check the current viewport. Try magnification while typing, opening help and finding the result. Place feedback near the active task. Confirm scrolling reaches both ends of tall dialogs. A resized viewport only tests layout.
- Measure wrapping sticky bars at the actual scale. Reserve space with scroll padding on the scroller and scroll margins on destinations. If stacked bars leave too little room, let them scroll away. Tab both directions with consent banners open, use fragment links, and check software keyboard overlap. [AA](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) addresses entirely obscured focused components with specified notes. Aim to show the whole target and its indicator.
- In [forced colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors), shadows and backgrounds can disappear. Keep a real border, an outline and a shape or text cue for selection. Prefer system colors, native elements and `currentColor` for meaningful icons. Preserve user overrides. Inspect disabled, checked, selected, invalid and focused states independently. Test increased contrast separately.

## Remove precise or timed input requirements

- Let a simple click or tap complete the action on release. Test pressing, sliding away and releasing outside. For drawing or dragging preview a change, permit cancellation, and commit once. Check the [pointer cancellation exceptions](https://www.w3.org/TR/WCAG22/#pointer-cancellation) before relying on down events.
- Give draggable items Move Up/Down buttons or a destination picker. Reuse the same move by stable ID for buttons, keyboard and drag. Expose boundaries, preserve selection and report position. Test the first and last items using one pointer without dragging. Keyboard support alone cannot demonstrate [single-pointer operation](https://www.w3.org/TR/WCAG22/#dragging-movements).
- Support both orientations unless a particular one is essential. Preserve form entries on rotation. Offer controls for pinch, path gestures and multipoint input. Provide a button alternative to device motion and let people disable motion activation unless an applicable exception holds.
- For single printable-character shortcuts, scope activation to the focused component, allow disabling, or support remapping with non-printable modifiers. Protect editing, composition and browser and assistive technology keys. Offer a visible equivalent command. Test dictation and focus outside the component.

Treat user preference combinations as separate tests. Start with a baseline and change one factor at a time. Then combine narrow layout with large text and RTL, or forced colors with keyboard navigation. Record the actual input, browser and emulated settings. If a single long word widens the page, inspect minimum grid track sizes and intrinsic button widths. Try `minmax(0, 1fr)` on the affected track and allow wrapping on the control. Recheck the full label and focus ring. Hiding horizontal overflow can conceal a clipped action.
