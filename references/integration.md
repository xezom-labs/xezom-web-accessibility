# Fit the project before adding code

Start at the edited route or component and one existing caller. Read the local instructions, manifest and lockfile, browser targets and nearest tests. Identify what renders HTML, when interactivity starts, what library owns the component and where data is committed. A framework mentioned in a dependency list might be unrelated to the current page.

| If you find | Check before extending |
| --- | --- |
| Server templates or a CMS | Inspect the resulting page for duplicated IDs, landmarks and labels across repeated blocks. Keep real links and working form actions. Test initial HTML before script startup. |
| Component wrappers | Follow props, attributes and refs to the focusable DOM element. A label on an outer container can leave the actual input unnamed. Verify native button type, keyboard activation, disabled behavior and rendered target. |
| React with server rendering | Use the project’s stable IDs for associations. Where supported, [useId](https://react.dev/reference/react/useId) can connect a field, hint and error. Keep server and client trees aligned. Choose list keys from stable data so editing or sorting does not replace the focused field. |
| Client routing | Separate a new page from an in-place filter. Check the browser title, heading, existing focus behavior and announcements on forward and Back. [Next.js](https://nextjs.org/docs/architecture/accessibility) can already announce routes. Avoid a second announcer. |
| Component library or portal | Check the installed version’s primary docs. Determine who manages focus, dismissal and background isolation. Exercise the composed result under the app’s CSS. Avoid adding competing keyboard handlers or nested controls. |

Reuse working conventions. If a dependency blocks a required operation, demonstrate the failing path and choose the smallest workable alternative. Do not migrate the stack, install a UI system or replace a working component just to follow an example. When a version or runtime is unknown, state the assumption and specify the remaining rendered check.
