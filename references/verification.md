# Check the changed task

Choose an outcome that could fail. Reuse a local fixture, existing test runner or available browser. Never submit a real order, message a customer or change someone’s system preferences for a test. Keep unrelated pages out of scope.

1. Start where a person starts. Traverse with Tab and Shift+Tab without shortcuts through scripted focus or clicks. Check actual focus, visible edges, order and whether the next keystroke operates the intended control.
2. Exercise the feature with its native keys. Check a boundary such as a collapsed header, Escape, repeated activation or a rejected value. Verify the resulting data as well as the visible state.
3. Inspect a narrow layout, long text and relevant user preferences. Check computed name, role, description and state in the available browser inspector for changed controls. Preserve separate notes on what was simulated.
4. For a failure, reproduce it, change the narrowest responsible code and replay the same sequence. Add a regression assertion in the project’s own tests where practical. Stop when the requested outcome is verified or name the concrete blocker.

## Example regression in an existing Playwright project

On a local fixture with the menu closed at a narrow width and the skip link first, start with focus at the top of a fresh page.

```js
await page.keyboard.press('Tab')
await page.keyboard.press('Tab')
const toggle = page.getByRole('button', { name: 'Menu', exact: true })
await expect(toggle).toBeFocused()
await page.keyboard.press('Enter')
await expect(toggle).toHaveAttribute('aria-expanded', 'true')
await page.keyboard.press('Tab')
await expect(page.getByRole('link', { name: 'Opening hours' })).toBeFocused()
await page.keyboard.press('Escape')
await expect(toggle).toBeFocused()
await expect(toggle).toHaveAttribute('aria-expanded', 'false')
await page.keyboard.press('Tab')
await expect(page.getByRole('button', { name: 'Pickup instructions' })).toBeFocused()
```

Adapt the starting order, accessible names and final destination to the actual task. The runnable [example tests](../tests/pickup.cjs) use Playwright with Node assertions. No Playwright installation is required to use this skill.

## Match claims to observations

- Source can suggest a missing label. An automated rule only covers its own checks and rendered state.
- Browser automation can verify key events, focus targets, DOM changes and saved values. A role locator or [ARIA snapshot](https://playwright.dev/docs/aria-snapshots) is a representation. Report an inspected browser accessibility tree separately.
- A screenshot can show clipping. A simulated preference or viewport leaves real system settings, magnification and device input open.
- For direct testing, record only the task and result observed on the named browser, platform and assistive technology. A useful human check is “With your screen reader, submit a full time slot, find the error again and choose a different time.” A speech result leaves voice commands, physical braille and switch operation unverified.

If tools are unavailable, provide the shortest untested sequence with the expected outcome. Avoid a broad checklist or a claim about the whole website.
