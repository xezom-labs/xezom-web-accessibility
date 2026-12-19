# Media and direct assistive technology checks

## Choose accessible content and controls

Inventory live versus recorded, audio-only, video-only and synchronized tracks. Follow [WAI media planning](https://www.w3.org/WAI/media/av/planning/) and [WCAG 2.2 time-based media](https://www.w3.org/TR/WCAG22/#time-based-media). Check alternatives already identified as equivalents for text.

- For prerecorded audio alone, provide equivalent text including speakers and relevant sounds. For prerecorded silent video give a descriptive alternative or equivalent audio track.
- For synchronized video with audio provide accurate synchronized captions, including meaningful sounds. Account for live captions at AA. Check whether meaningful visual information is already in the audio. At Level A a qualifying media alternative can address the prerecorded description requirement. At AA supply audio description where needed. A transcript alone cannot substitute for required captions or AA description.
- Start with a native player. Verify keyboard play/pause, seek where applicable, mute and volume, captions, description track or described version, playback state and exit from full screen. Use labelled controls with current values. Verify track language, timing, legibility and availability after a source change. Test an unavailable track and a failed embed with an alternate route.
- Default to user-initiated playback. For automatic audio lasting more than three seconds provide pause/stop or an independent volume control. For qualifying automatic movement lasting over five seconds alongside content provide pause, stop or hide. For qualifying auto-updates also allow control of frequency. Check essential exceptions. Keep reduced motion independent of audio.
- Avoid flashing effects. Review loops, abrupt cuts and combined effects at full size. Where flashes exceed three in a second, remove them or obtain a qualified [threshold evaluation](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold), including red flashes. Never ask someone to watch potentially hazardous material to determine safety.

## Verify one task across input methods

Choose a realistic outcome and an interruption. Record versions, input settings that affect the task and what happened. With permission and disposable data, try the [pickup demo](../assets/pickup.html) using the following paths.

| Method | Question to resolve |
| --- | --- |
| Screen reader | On an available pair such as NVDA with Firefox or VoiceOver with Safari, find the form using reading navigation, enter interaction mode as needed, choose 9 am and save. Determine whether the time, hint and error can be found again. Correct to 10 am and check confirmation. Repeat the same sequence on a second supported pair before comparing. |
| Refreshable braille | Check concise names, current choice, edit position and persistent correction text. Pan to the end of the error and back. Route the cursor into the name and edit one character. Identify physical hardware separately from a simulated panel. |
| Voice navigation | Keep visible wording in the accessible name. Give repeated actions visible distinguishing context where possible. Try speaking the visible Save pickup command without number overlays. Verify it triggers once. Record the actual voice tool and language. |
| Switch access | Scan to the field, choose a time, dismiss instructions and recover from an error without a timed sequence. Check grouping, reachable exit and scan cost across repeated rows. Test the actual switch configuration separately from keyboard emulation. |
| Magnification and cognition | Locate the result near the action while zoomed, interrupt the task and resume. Keep step names, help location and important decisions stable. Avoid demanding recall of earlier answers. |

When hardware or a reader is unavailable, finish the permitted source and browser work. Provide one precise pending check, for example “In Safari with VoiceOver, after saving 9 am, can you return to Pickup time and hear the error again?” Never infer speech from an accessible description or infer physical routing from a screenshot.
