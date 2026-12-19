# Choose a keyboard model before writing handlers

Start with a working native control. Check [permitted HTML and ARIA combinations](https://www.w3.org/TR/html-aria/). Treat [APG patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) as design guidance, then exercise the supported devices. Roles alone supply no keyboard behavior.

## Select, navigate or act

- For one value from a short list, label a `select` or use grouped radios. Preserve submitted values independently of translated labels. Changing the option should not unexpectedly submit or navigate.
- For destinations, expose ordinary links under a disclosure button. For a short set of actions, buttons often suffice. Reserve a menu button for application commands. Implement open with Enter/Space, move focus into the menu, arrow navigation, activation, Escape back to the trigger, and Tab out with dismissal. Reflect expansion immediately.
- Reject nested links and buttons, role-only clickable containers, positive tabindex fixes and focusable elements under `aria-hidden`. Split a clickable card into a heading link and sibling actions. Trace both activation paths and confirm only the intended action fires.

## Build a composite

Write down the accessible name, role, owned children, selected value, active item, disabled rules, entry, exit and dismissal. Provide an actual label and keep one source of state. For [roving tabindex](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), set only the current tab stop to 0, its peers to −1, then move DOM focus and scroll it into view. With supported `aria-activedescendant` roles, retain DOM focus on the owner, point to a valid exposed option in the owned or permitted controlled popup, style the active item and scroll it into view. Clear a stale reference before removal. Do not run both strategies on one collection.

**Editable combobox.** For a [list of suggestions](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), label the input, link its listbox with `aria-controls` and synchronize `aria-expanded`. Give options stable IDs and expose selection according to the chosen pattern. Separate query text, highlighted result and committed ID. In a manual-selection design, Up/Down previews options, Enter accepts one once, Escape closes without committing and Tab continues. Preserve typing, platform editing keys and composition. Invalidate an old ID when its text is edited. Ignore late responses by request identity. With no matches, clear the active ID, close the popup and provide a persistent result message outside it. Try a slow first query followed by a fast empty query, then Escape and form submission.

**Tabs.** Name the tablist. Pair each tab’s controls reference with a labelled tabpanel. Keep only the selected panel visible and mark only its tab selected. Use Left/Right in a horizontal list, Up/Down in a vertical one. Preserve page scrolling on the other axis. Activate on focus only when the panel appears without noticeable delay. For manual activation, arrows move focus while Enter/Space changes selection. Restore the selected tab as the entry stop after exit. If the panel begins with static content, make it reachable with Tab. Try Home/End, backward traversal, two instances and removal of the current tab. See the [working example](../assets/schedule.js).

**Accordion.** Prefer `details` with a `summary` for independent disclosure. For controlled sections, put a button inside each heading. Update expanded state and the controlled panel’s hidden state together. Keep sibling actions outside the toggle. If closing externally with focus inside, return focus before hiding. Preserve form entries across collapse and reopen an invalid section before focusing its field.

## Help and rotating content

- A tooltip supplements a stable name. Associate the description with the trigger. Offer the same information on keyboard focus and hover and an alternative for touch. Keep it open as the pointer crosses onto it, dismiss with Escape without moving focus, and prevent immediate reopening until a fresh interaction. Follow [hover and focus exceptions](https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus). Put essential instructions inline.
- For interactive help, use a button and nonmodal panel. Where supported, [popover](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using) with `popovertarget` and auto dismissal can handle layering and light dismissal. Supply appropriate semantics separately. Let Tab leave, check Escape and the next stop, and respect a click on another control. Use inline details if unsupported. For blocking decisions follow [modal guidance](navigation.md).
- Prefer manual slides. Give the [carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) a name, identify each slide by subject or position, and hide offscreen interactive content from navigation. Provide accessible Previous and Next buttons alongside any swipe. Keep focus on the button. If rotating, put a stop/start control first, stop on focus entry and hover, and require deliberate restart after focus entry. Honor reduced motion. Announce a manual change concisely and silence automatic chatter.

Check every pattern with the pointer untouched, then try touch dismissal, long labels, forced colors and a real screen reader. Inspect both the hidden and expanded states.
