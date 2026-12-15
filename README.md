# Xezom Web Accessibility

Build accessible websites and web apps from the first design decision. This free, [MIT-licensed](LICENSE) Agent Skill helps coding assistants apply [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level A and AA guidance while they build your feature. No Xezom account, subscription or runtime dependency is required.

[Install](#install) · [Try it](#try-it) · [Examples](#examples) · [Contribute](#contribute) · [Changelog](CHANGELOG.md)

## Try it

> Build a bakery pickup page. Put the links behind a Menu button on phones. Add pickup instructions and let customers choose a time. The kitchen can reject a full slot.

Try opening the menu with Enter, tabbing to a link and pressing Escape. Where does focus land? After a rejected time, can you correct just that choice and save without retyping your name?

[Try the pickup example](#examples) or ask your assistant to build this in your existing stack. The skill follows the task from design through a focused check.

| When you ask for… | What the assistant considers |
| --- | --- |
| A new page or refactor | [Plan the interaction](SKILL.md), [identify the existing stack](references/integration.md) and preserve [semantic structure](references/structure.md). |
| A component or icon | Use [native controls and visible labels](references/controls.md). Decide [what the image contributes](references/images.md) and give each action a useful name. |
| A responsive layout | Preserve [contrast, focus, reflow and reduced motion](references/appearance.md) as content grows or moves. |
| Mobile navigation or a dialog | Keep [keyboard access and visible state](references/navigation.md) together through opening, resizing and dismissal. |
| A form or async update | [Keep drafts and explain errors](references/forms.md), protect against duplicate submissions and make retry possible. |
| A fix | [Reproduce the failed action and retest](references/verification.md) without broadening the task. |

The skill works on the web interface you ask about. It can also explain a design or review a snippet without edits. Its coverage is intentionally limited. It provides no site-wide audit, severity score or certification.

## Install

Install the full directory once in your project, including the references and examples. Start in your project root with Git available. The commands below follow the main branch. To pin a version, check out the desired published tag inside the clone. Review changes before updating.

### Codex

```sh
mkdir -p .agents/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .agents/skills/xezom-web-accessibility
```

Open a fresh session. [Codex](https://learn.chatgpt.com/docs/build-skills) can select the skill automatically. To request it directly, include `$xezom-web-accessibility` in your prompt. In one local trial, Codex CLI 0.178.0-alpha.5 loaded the skill for an ordinary request to build a neighborhood classes website. The generated page passed keyboard checks for mobile navigation, validation and retry in Chromium. Selection varies by prompt, host and settings.

### Claude Code

```sh
mkdir -p .claude/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .claude/skills/xezom-web-accessibility
```

Try `/xezom-web-accessibility` followed by your task. See [Claude Code skills](https://code.claude.com/docs/en/skills). Independent testing is pending.

### GitHub Copilot and other assistants

[Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) supports the project locations above. Reuse one installation and ask for the skill by name. For [VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills) or another [Agent Skills](https://agentskills.io/specification) client, check its supported paths and invocation settings. These clients have not been independently tested.

## Examples

Open [pickup.html](assets/pickup.html) in a local browser with the other assets alongside it. The demo runs entirely on your device. No data is transmitted and it places no orders.

1. At a narrow width, open Menu, move to a link, then press Escape. Try Skip to main content and Tab to Pickup instructions. Open and dismiss the dialog.
2. Use a fictional name and select 9 am. The full slot produces a persistent field error. Choose 10 am to succeed.
3. Choose 11 am to simulate a temporary outage. Activate Save pickup again. Check that your entries survived.

Adapt [the behaviors](assets/pickup.js) and [responsive styles](assets/pickup.css) individually. Replace the simulated operation with your own submission logic before using the pattern in a real app. Without JavaScript the demo keeps links and instructions available and explains why the form is unavailable.

Open [bakery.html](assets/bakery.html) in a browser from your downloaded copy. Follow “Estimate bread prices” to [estimate.html](assets/estimate.html). Keep [bakery.css](assets/bakery.css) alongside both files. The calculator uses local JavaScript and places no orders.

Adapt the hours list to your own content and heading depth. For the calculator, connect your own operation to the form and keep the label associated with its field. Recheck the theme and focus indicator in the destination page.

## Contribute

**Your experience using a website is enough to contribute.** [Describe an accessibility barrier](https://github.com/xezom-labs/xezom-web-accessibility/issues/new?template=accessibility.yml) or [suggest a change](https://github.com/xezom-labs/xezom-web-accessibility/issues/new/choose). A sentence in plain text is welcome. Omit private information. No code, screenshots or medical details are needed.

See [contributing and local checks](CONTRIBUTING.md), [evaluation scenarios](tests/evaluation-scenarios.md), our [code of conduct](CODE_OF_CONDUCT.md) and [private security reporting](SECURITY.md).

Maintained by [Xezom](https://www.xezom.com/).
