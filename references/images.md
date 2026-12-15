# Images and icons

Ask what a person loses if the image disappears. Inspect the actual asset, its surrounding text and the action it belongs to. If the content is unavailable, identify the missing information instead of inventing it from a filename.

| Purpose | Choice |
| --- | --- |
| Show where to enter a shop | Describe the useful distinguishing feature, for example “Pickup entrance under the striped awning, left of the main door” if the image shows it. |
| Decoration or the same information as nearby text | Use `alt=""` on an ordinary image. Omission can expose a filename. Keep decorative backgrounds in CSS. |
| Image is the only content of a link | Convey the destination in the image alternative, such as “Alder Street Bakery home”. With equivalent text already inside the link, give the image an empty alternative. |
| Icon beside the visible word Menu | Give the button its name from the text. Hide just the redundant inline SVG with `aria-hidden="true"`. Never hide the button or a focusable child. |
| Icon-only action | Put a concise localized action name on the native button. Distinguish repeated actions, for example “Remove rye loaf”. A tooltip alone is insufficient. |
| Standalone informative inline SVG | Give the SVG an image role and a name from a title referenced by a unique ID. Preserve separately operable controls outside a flattened graphic. |
| Chart or diagram | State the takeaway briefly and provide equivalent values or relationships in adjacent structured text or a table. |

Check the final control has one useful name, including in repeated cards. Inspect a missing-image state and ensure the task still makes sense. See [WAI’s image decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) and [WCAG non-text content](https://www.w3.org/TR/WCAG22/#non-text-content).
