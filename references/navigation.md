# Navigation and dialogs

Decide whether opening the surface should block the rest of the page. A row of site links usually needs a disclosure. A confirmation that makes the background unavailable needs a modal. [The pickup example](../assets/pickup.html) uses both with [separate behaviors](../assets/pickup.js).

## Site header and mobile navigation

1. Put destinations in a navigation landmark as real links. Mark the current page with `aria-current="page"` when useful. Preserve a meaningful source sequence across layouts. Avoid positive tabindex and using CSS order to repair a confusing sequence.
2. Where navigation repeats, provide a [bypass](https://www.w3.org/WAI/WCAG22/Techniques/general/G1) such as a first link to a unique main target. Keep it visible at least on focus. A target with `tabindex="-1"` can take focus without adding a Tab stop. Check the next Tab reaches main content, including under sticky headers.
3. Start with links available. Expose a real button when its handler works. Associate it with the list using a stable ID and `aria-controls`. Derive `aria-expanded` and visibility from one state. Keep collapsed links out of keyboard traversal. Watch for display rules overriding the hidden attribute.
4. With a simple disclosure, keep focus on the trigger on open. Tab reaches the first link. Escape inside closes and returns to the trigger. Let users leave by Tab. For a link within the page, let focus proceed to the destination. Avoid a focus trap or application menu roles.
5. Resize while focus is inside. When switching to a narrow layout, keep the links open if a link has focus. When removing a focused toggle on wider screens, move to a surviving link first. Do not relocate focus outside the affected area. Also check script failure and late hydration.

[APG disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) is an example, not a required key map. Respect [meaningful focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html).

## Modal dialog

- Prefer an existing proven dialog or native [showModal()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal). A bare open attribute or aria-modal flag alone does not provide modal interaction. Check browser targets. For optional help, keep the information available inline as a fallback.
- Name the dialog from a visible heading. Put focus on the first useful control, a safe choice for a destructive decision, or a static heading with negative tabindex for long structured content. Avoid flattening long content into one description. Keep a visible close action, Escape cancellation and an independent confirmation path.
- Check that Tab and reverse Tab cannot reach the page behind the modal. Preserve drafts on an unsuccessful save. Only apply the intended change on confirmation. Cancel should leave committed state alone.
- Let native restoration work when the opener survives. If the action removes it, choose a logical remaining item by stable identity after the new DOM is ready. Do not blindly refocus after a user has already moved. Test cancel, close, reopen and confirmation independently.

See the [HTML dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) and [APG dialog guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
