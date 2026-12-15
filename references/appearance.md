# Keep text and focus visible

Check the foreground against the background that actually appears beneath it, including opacity, overlays and changes on hover or focus. For an image or gradient check the least legible area or add a solid backing. Recheck after theme changes. Do not round a failing ratio up to the threshold.

| WCAG 2.2 AA criterion | Apply it to |
| --- | --- |
| [1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Text and images of text generally need 4.5 to 1. Qualifying large text needs 3 to 1, starting at 18 pt regular or 14 pt bold or equivalent. Inactive controls, incidental text and logotypes have exceptions. |
| [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | Necessary visual cues for controls, states and meaningful graphics generally need 3 to 1 against adjacent colors. Check exceptions including inactive controls and unmodified browser appearance. |
| [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) | Keyboard users need a way to see which element has focus. [Focus Appearance](https://www.w3.org/TR/WCAG22/#focus-appearance) adds AAA requirements. |

Keep a usable browser outline. When customizing, style [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible) without suppressing the fallback. In [the example CSS](../assets/bakery.css), the offset separates the blue ring from the dark button against a light surface. Recheck these pairs on the destination site.

Tab forward and back through the actual layout. Inspect the indicator at the first and last control, near overflow edges and under sticky content. Hover or a selected state alone cannot show which element receives the next keystroke. A focus assertion alone cannot show whether an outline is visible.
