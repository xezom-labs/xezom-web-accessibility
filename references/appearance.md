# Keep text and focus visible

Check the foreground against the background that actually appears beneath it, including opacity, overlays and changes on hover or focus. For an image or gradient check the least legible area or add a solid backing. Recheck after theme changes. Do not round a failing ratio up to the threshold.

| WCAG 2.2 AA criterion | Apply it to |
| --- | --- |
| [1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Text and images of text generally need 4.5 to 1. Qualifying large text needs 3 to 1, starting at 18 pt regular or 14 pt bold or equivalent. Inactive controls, incidental text and logotypes have exceptions. |
| [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | Necessary visual cues for controls, states and meaningful graphics generally need 3 to 1 against adjacent colors. Check exceptions including inactive controls and unmodified browser appearance. |
| [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) | Keyboard users need a way to see which element has focus. [Focus Appearance](https://www.w3.org/TR/WCAG22/#focus-appearance) adds AAA requirements. |

Keep a usable browser outline. When customizing, style [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible) without suppressing the fallback. In [the example CSS](../assets/bakery.css), the offset separates the blue ring from the dark button against a light surface. Recheck these pairs on the destination site.

Tab forward and back through the actual layout. Inspect the indicator at the first and last control, near overflow edges and under sticky content. Hover or a selected state alone cannot show which element receives the next keystroke. A focus assertion alone cannot show whether an outline is visible.

## Responsive layouts and preferences

- Keep a textual or shape cue alongside color. Make “Time unavailable” readable without its red border. Preserve selected and focused indicators separately. See [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
- Let text and controls wrap and grow. Prefer content-driven heights, flexible columns and relative text sizes. Check long translations and remove unnecessary minimum widths. Keep DOM order meaningful when columns stack. Avoid zoom restrictions. Units alone cannot guarantee accessibility.
- Check [text resizing to 200%](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) separately. Try 320 CSS pixels wide for vertically scrolling content or 256 high for horizontal reading. Inspect two-dimensional exceptions such as a data table separately. Check the full task including expanded navigation, long errors and dialogs. Narrowing a viewport does not establish browser zoom behavior.
- Give pointer targets generous space. [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) uses 24 by 24 CSS pixels with spacing, equivalent, inline, user-agent and essential exceptions. For the spacing exception, check centered 24 CSS pixel circles around undersized targets against other targets and other undersized circles. A larger design target is a useful preference.
- Start with the usable final state. Add optional motion only when [the preference allows it](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion). Apply the preference where movement originates, including scripted transitions. Ensure completion, focus and controls work even if no animation event fires. Reduced motion is a recommended default practice. [Animation from Interactions](https://www.w3.org/TR/WCAG22/#animation-from-interactions) is AAA. Separately address applicable [pause, stop or hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide) requirements.
