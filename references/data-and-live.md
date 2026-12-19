# Keep place as data changes

## Find and compare

Use a labelled search field and a real Clear action. Keep the input mounted, preserve the query and distinguish initial, loading, no matches, error and success. Carry filters into pagination and history. For each query, advance a generation counter. A callback may change results, errors or busy state only while its generation is current. Invalidate on clear too. Test a slow failure after a fast success. See the [schedule example](../assets/schedule.js).

Default to a real table for comparison. Give it a caption and header cells with appropriate row or column scope. For irregular headers, use explicit associations or split the table. Put a sort button inside the header, keep focus on it, set `aria-sort` on the active header only and show direction in text or a named cue. Keep associated values and selected IDs together as rows move. Preserve headers in the narrow view. Where two-dimensional reading is essential, provide a discoverable, keyboard-scrollable region and keep the surrounding page reflowable. [WAI tables tutorial](https://www.w3.org/WAI/tutorials/tables/)

Use a [grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) only for a genuine composite. Make one cell or its operative child the entry point. Implement arrows between cells, Home/End within rows and navigation to grid boundaries. Reflect selection separately. Define Enter or F2 to edit where appropriate, Escape to cancel and restore cell navigation, and how to commit and exit. Editing keys belong to the editor until exit. Test a sort during editing, an invalid commit and reaching the next control with Tab.

## Preserve a return point

- Use links for navigable result pages, a labelled navigation region and `aria-current="page"` for the current one. Preserve filters, identify the displayed range and give Back a meaningful restoration point. Keep disabled destinations out of the link sequence.
- Prefer explicit Load more with stable focus and a count of additions. If automatically loading, provide a way to stop, reach following content and return to the same item. Remove a spent load button only after choosing a surviving focus target when needed. Expose end and retry states.
- For virtual lists, key rows by record ID and pin the active or editing row until focus can safely move. Recycle neither focused controls nor referenced active descendants. When supported by the role, provide one-based `aria-posinset` and `aria-setsize` (−1 if unknown). Use grid row counts and indices instead for grids, including header rows consistently. Test jumping across a render boundary, deleting the last row, and returning from details. Offer paging if navigation or find-in-page breaks.
- For route transitions, update title, current navigation and heading. On a genuine new view place focus at a useful starting point if the router does not already do so. For inline changes leave the user in context. On Back restore the prior record or nearest surviving neighbor. Resolve the target after rendering by ID. Discard deferred focus if another route wins or the user has moved. Avoid duplicate route announcers.

## Live status and performance

Mount a stable empty status region before updates. Announce a settled count or milestone in a short sentence. Use assertive alerts sparingly for genuinely urgent events. Keep a persistent visible record. A focused error may already supply the information. If using `aria-busy` while batching changes, clear it on success, failure and cancellation. Avoid replacing the live node along with the result set.

For chat, prices and streaming progress, buffer bursts, avoid forced scrolling while reading older content, show “12 newer messages” and offer jump to latest. Pause display where appropriate, then reconcile by ID without announcing a backlog. Test an update while someone edits or reads history. Measure input-to-paint delay and mounted row or accessibility node counts on representative data. Compare before and after at the same load. Preserve names, focus and important events when reducing churn.

## Charts, canvas, maps and editors

- State the chart’s question, trend, scales, units, time period and gaps. Provide exact values in a table or equivalent text. Synchronize filtering, legends and drill-down by series ID. Test whether someone can locate the maximum and compare two dates without color or pointing.
- Keep a shared scene model for Canvas or WebGL. Represent meaningful objects in an ordered DOM list or inspector, expose selection and equivalent move, edit and reset actions. Keep decoration out of the reading sequence. Test the same state change from the drawing and the alternative, including undo. Avoid one tab stop per point.
- Pair maps with searchable named results, addresses, distances and text directions. Support button zoom, pan, reset and list selection. Keep marker selection synchronized without forcing animation. Test choosing a location without geolocation, dragging or interpreting the map.
- Prefer a native editor or the project’s established editing engine. For rich text, name the editing surface, expose formatting state (including mixed values), and make toolbar controls keyboard reachable. Save the selection in document coordinates before moving focus. Map it through edits and restore it when returning to the editor. Preserve composition, clipboard, native shortcuts and undo history. Test selection across paragraphs, bold, return to typing, undo and a failed save.
