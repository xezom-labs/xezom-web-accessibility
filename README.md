# Xezom Web Accessibility

Build accessible websites and web apps from the first design decision. This free, [MIT-licensed](LICENSE) Agent Skill helps coding assistants apply [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level A and AA guidance while they build your feature. No Xezom account, subscription or runtime dependency is required.

[Install](#install) · [Try it](#try-it) · [Examples](#examples) · [Contribute](#contribute) · [Changelog](CHANGELOG.md)

## Try it

> Build a bakery website with opening hours and a calculator for the price of several loaves.

Look for meaningful headings, links to destinations, a visible label for the quantity and a button that calculates the price. Try using the keyboard. Can you see where focus is and tell which action you are about to take?

The first candidate covers ten capabilities.

| Area | What the assistant applies |
| --- | --- |
| [Planning](SKILL.md) | Plans the task and outcome before choosing components. |
| [Page structure](references/structure.md) | Chooses semantic HTML, organizes headings and identifies landmarks. |
| [Controls](references/controls.md) | Prefers native HTML before ARIA, derives accessible names, distinguishes links from buttons and associates visible form labels. |
| [Appearance](references/appearance.md) | Checks color contrast and preserves visible keyboard focus. |

The skill works on the web interface you ask about. It can also explain a design or review a snippet without edits. Its coverage is intentionally limited. It provides no site-wide audit, severity score or certification.

## Install

Install the full directory once in your project, including the references and examples. Start in your project root with Git available. The commands below follow the main branch. To pin a version, check out the desired published tag inside the clone. Review changes before updating.

### Codex

```sh
mkdir -p .agents/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .agents/skills/xezom-web-accessibility
```

Open a fresh session. [Codex](https://learn.chatgpt.com/docs/build-skills) can select the skill automatically. To request it directly, include `$xezom-web-accessibility` in your prompt. Codex CLI 0.177.4 loaded the skill for the ordinary bakery planning prompt in one local trial. Selection varies by prompt, host and settings.

### Claude Code

```sh
mkdir -p .claude/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .claude/skills/xezom-web-accessibility
```

Try `/xezom-web-accessibility` followed by your task. See [Claude Code skills](https://code.claude.com/docs/en/skills). Independent testing is pending.

### GitHub Copilot and other assistants

[Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) supports the project locations above. Reuse one installation and ask for the skill by name. For [VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills) or another [Agent Skills](https://agentskills.io/specification) client, check its supported paths and invocation settings. These clients have not been independently tested.

## Examples

Open [bakery.html](assets/bakery.html) in a browser from your downloaded copy. Follow “Estimate bread prices” to [estimate.html](assets/estimate.html). Keep [bakery.css](assets/bakery.css) alongside both files. The calculator uses local JavaScript and places no orders.

Adapt the hours list to your own content and heading depth. For the calculator, connect your own operation to the form and keep the label associated with its field. Recheck the theme and focus indicator in the destination page.

## Contribute

**Your experience using a website is enough to contribute.** [Describe an accessibility barrier](https://github.com/xezom-labs/xezom-web-accessibility/issues/new?template=accessibility.yml) or [suggest a change](https://github.com/xezom-labs/xezom-web-accessibility/issues/new/choose). A sentence in plain text is welcome. Omit private information. No code, screenshots or medical details are needed.

See [contributing and local checks](CONTRIBUTING.md), [evaluation scenarios](tests/evaluation-scenarios.md), our [code of conduct](CODE_OF_CONDUCT.md) and [private security reporting](SECURITY.md).

Maintained by [Xezom](https://www.xezom.com/).
