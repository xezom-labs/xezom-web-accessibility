# Forms that recover from failure

Use the existing form, validation and server conventions. Keep a working native submission path when one exists. A form that depends on JavaScript needs an honest fallback if setup fails. The [pickup demo](../assets/pickup.html) simulates a response locally. Replace its [demo transport](../assets/pickup.js) with the project’s own operation. Never copy simulated success into a real transaction.

## One field, several independent facts

- Keep the label stable, the editable value separate and any format hint visible. Reference the hint by ID with `aria-describedby`. For personal data use appropriate native input types and autocomplete tokens.
- Retain native constraints where suitable. Only take over browser validation when equivalent feedback is ready. Validate on the server too. On failure identify the field in text, explain the correction if known, mark the field invalid and include its error ID alongside existing hint IDs. Never rely on a red outline or a disappearing toast.
- Clear obsolete errors and invalid state on correction. Keep other errors, hints and all valid input. Avoid announcing every keystroke. With one failure, focus the field when that helps recovery. With several, consider a focused summary containing links to fields in document order. Let the user revisit each message.
- When a response arrives late, avoid taking focus from someone who moved elsewhere. Track whether focus left while waiting, including a trip away and back to the same button. Comparing the final active element with the starting one misses that case. Give feedback near the original task. A service outage belongs to the operation, not an individual field.

## One submission path

| Transition | Implementation decision | Observable check |
| --- | --- | --- |
| Ready → pending | Use one submit handler for Enter and button activation. Set an in-flight guard before awaiting. Preserve focus and make availability clear. ARIA-disabled needs its own activation guard. | Two quick activations dispatch once. The current values remain visible. |
| Pending → rejected | Keep the draft. Distinguish a rejected value from a transport failure. Restore controls before moving focus. | A rejected time offers a correction. An outage offers retry without re-entry. |
| Pending → saved | Show a persistent confirmation for the actual submitted values. Clear busy state on every exit. | Success appears only after confirmation. Replaying the same action cannot silently create a second record. |

When editing remains enabled, match responses to a request ID and submitted snapshot so an older response cannot overwrite later work. UI guards alone cannot ensure exactly-once writes. For consequential operations use the application’s server-side duplicate protection and reconcile uncertain outcomes before replay.

## Dynamic content

Put a stable, initially empty `role="status"` in the page before a polite update. Change its text for meaningful progress or completion without moving focus. Keep results available after an animation ends. Reserve alerts for urgent interruptions. Avoid simultaneous alert, focused summary and identical field announcement. Verify actual reader output separately.

For search or filtering, distinguish “Loading”, “No results for …”, failure with Retry and the final count. Keep the query and input focus, offer a way to clear filters and ignore superseded results. Announce settled results rather than every key.

Use [WAI form notifications](https://www.w3.org/WAI/tutorials/forms/notifications/), [error suggestions](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) and [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
