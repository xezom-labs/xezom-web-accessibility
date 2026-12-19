# Xezom Web Accessibility · Agent Skill

**Help your AI coding agent build accessible websites and web apps from the first design decision.**

An **agent skill** is a folder of [instructions](SKILL.md), guides and examples for your coding agent. Ask for a feature in your own words. Assistants that support automatic selection can use this skill to plan, build and check the feature even if you never mention accessibility.

Free, open source and [MIT-licensed](LICENSE). There’s no script to add to your site and no Xezom account required.

[Install](#install) · [What this skill can do](#what-this-skill-can-do) · [Try it](#try-it) · [Examples](#examples) · [Implementation guides](#implementation-guides) · **[Contribute](#contribute)**

## What this skill can do

**15 specialized guides cover 120 accessibility capabilities.** The agent uses the guides relevant to your task and targets [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/), including applicable Level A criteria.

| Area | How the skill helps your agent |
| --- | --- |
| Accessible foundations | Structure pages with [semantic HTML and headings](references/structure.md), label [native controls](references/controls.md) and choose useful [image and icon alternatives](references/images.md). |
| Interactive components | Manage keyboard focus in [mobile navigation and dialogs](references/navigation.md). Choose keyboard behavior and ARIA states for [tabs, comboboxes, accordions and carousels](references/widgets.md). |
| Forms and transactions | [Keep entries after a failed save](references/forms.md), explain how to correct errors and prevent duplicate submissions during [sign-in and checkout](references/transactions.md). |
| Complex applications | Keep a person’s place when [search results, tables or grids update](references/data-and-live.md). Make charts, maps and editors usable without a mouse. |
| Frameworks and design systems | [Check what existing components handle](references/integration.md) and adapt to [React, Next.js, Vue, Angular, Svelte, WordPress and other stacks](references/frameworks.md). |
| Adaptive interfaces | Preserve [contrast, visible focus and reduced motion](references/appearance.md). Handle [zoom, forced colors, right-to-left text and alternatives to dragging](references/layout-input.md). |
| Media and assistive technology | Plan captions and audio descriptions, then guide [hands-on checks with screen readers, voice commands, switches and braille displays](references/media-and-assistance.md). |
| Testing and regression prevention | [Reproduce a problem and retest the fix](references/verification.md). Write [Playwright tests](references/testing.md), inspect the accessibility tree and run targeted axe-core checks. |

**What’s been tested?** The [class schedule and booking tests](tests/workflows.cjs) ran in Chromium, Firefox and WebKit through Playwright. These checks cover selected workflows. Direct testing with assistive technology and individual frameworks is still pending. A focused check cannot establish site-wide conformance.

## Try it

> Build a bakery pickup form. Ask for a name and a pickup time. The kitchen can reject a time if it fills up.

**What should happen when a time fills up?** The customer should be able to choose another time without retyping their name. The skill guides the agent to connect the error to the time field, keep the other answers and make the correction possible by keyboard.

See it for yourself in the [local pickup demo](#examples). Try 9 am, then change just the time to 10 am.

**[Tell us where you got stuck](#contribute).** A sentence about what happened is enough.

## Install

**Try it without installing.** Share [SKILL.md](SKILL.md) with your assistant, along with any linked files it needs. Paste the pickup request above.

**Install for one project.** Open a terminal in the top-level folder of your project. Choose the one-command installer or a Git clone. Use one method per skill to avoid duplicate copies.

### One-command install

With Git, npm and Node.js 22.20.0 or newer, run this command for **Codex**. For **Claude Code**, replace `codex` with `claude-code`. For **GitHub Copilot CLI**, use `github-copilot`.

```sh
npx --yes skills@1.11.0 add xezom-labs/xezom-web-accessibility --project --agent codex --yes --no-telemetry
```

This runs the [Vercel skills CLI](https://github.com/vercel-labs/skills) without confirmation prompts. Review [the instructions](SKILL.md) first. The command installs the current default branch in this project and records the revision in `skills-lock.json`. It disables CLI telemetry for this run.

Check for `xezom-web-accessibility/SKILL.md` inside `.agents/skills` for Codex or Copilot CLI, or `.claude/skills` for Claude Code. Start a new session and try the prompt above. The installer was tested in fresh projects for all three agents. This checks the installed files only.

### Install with Git

Choose the commands for your agent below. Copilot CLI can use either location.

#### Codex

```sh
mkdir -p .agents/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .agents/skills/xezom-web-accessibility
```

Start a fresh [Codex](https://learn.chatgpt.com/docs/build-skills) session in your project. Try this planning request to call the skill by name without changing code.

> Use `$xezom-web-accessibility`. Plan a bakery pickup form with a name and pickup time. Explain how a customer can recover if a time fills up. Leave files unchanged.

#### Claude Code

```sh
mkdir -p .claude/skills
git clone https://github.com/xezom-labs/xezom-web-accessibility.git .claude/skills/xezom-web-accessibility
```

In [Claude Code](https://code.claude.com/docs/en/skills), start your prompt with `/xezom-web-accessibility` followed by your task.

#### GitHub Copilot CLI and other assistants

[Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) can use either installation above. Start a fresh session and enter `/skills get xezom-web-accessibility` to check discovery. Ask Copilot to use the skill by name.

For other [Agent Skills](https://agentskills.io/specification) clients, keep the skill folder intact. Look for `xezom-web-accessibility/SKILL.md` inside the folder your client scans.

### Selection and updates

Codex can select the skill automatically when you work on a website or web app. Selection depends on your prompt and settings.

In one local trial, Codex CLI 0.178.0-alpha.5 selected this skill for an ordinary website request. The generated page passed keyboard checks for mobile navigation, validation and retry in Chromium. End-to-end behavior in other clients remains unverified.

**CLI installs.** Review the [release notes](https://github.com/xezom-labs/xezom-web-accessibility/releases) and run `npx skills@1.11.0 update xezom-web-accessibility --project` from the project root. Review changes to the installed files and lockfile.

**Git clones.** Each clone creates a separate Git repository. For a local setup, leave that folder out of your project’s commits. Run these commands inside the clone.

- **Follow main.** Review the [changelog](CHANGELOG.md) and run `git pull --ff-only` while on `main`.
- **Pin a version.** Run `git tag --list`, then `git switch --detach <tag>` with a tag from that list. Use `git switch main` to resume following the branch.

## Examples

### Pickup form and mobile navigation

From your local copy of the skill, open [assets/pickup.html](assets/pickup.html) in a browser. Keep the other files in the same folder. The demo runs entirely on your device. No data is transmitted and it places no orders.

1. At a narrow width, open Menu, move to a link, then press Escape. Try Skip to main content and Tab to Pickup instructions. Open and dismiss the dialog.
2. Enter a fictional name, choose 9 am and activate **Save pickup**. Check for an error next to the time field. Choose 10 am and save again without retyping your name.
3. Choose 11 am and save to simulate a temporary outage. Activate **Save pickup** again. Check that your entries survived.

Adapt [the behaviors](assets/pickup.js) and [responsive styles](assets/pickup.css) individually. Replace the simulated operation with your own submission logic before using the pattern in a real app. Without JavaScript the demo keeps links and instructions available and explains why the form is unavailable.

### Bakery hours and price calculator

Open [bakery.html](assets/bakery.html) in a browser from your downloaded copy. Follow “Estimate bread prices” to [estimate.html](assets/estimate.html). Keep [bakery.css](assets/bakery.css) alongside both files. The calculator uses local JavaScript and places no orders. If scripts are blocked the page lists prices for all four quantities.

Adapt the hours list to your own content and heading depth. For the calculator, connect your own operation to the form and keep the label associated with its field. Recheck the theme and focus indicator in the destination page.

### Sort and search the class schedule

Open [the schedule](assets/schedule.html) from a local copy. Use the arrow keys to explore the tabs, then Enter or Space to switch panels. Search for “rye”, clear the search and change the time order. Disable JavaScript in a test browser and both sections remain readable.

The [workflow tests](tests/workflows.cjs) also start a disposable local server. A customer can correct an unavailable pickup time without retyping their name, even with scripts disabled.

## Implementation guides

Choose a guide from the [capability overview](#what-this-skill-can-do) or follow one decision through the pickup example. Start with [form state and recovery](references/forms.md), see how [the submit handler](assets/pickup.js) handles a delayed reply, then [run the example tests](CONTRIBUTING.md#run-relevant-checks) to check where keyboard focus lands.

**Try a source review**

> Review the pickup form without editing or running it. If I move to another control while Save is pending, could a late error take focus away? Point to the code and suggest a keyboard test.

Ask the agent to separate what it inferred from source, what it observed in a browser and what still needs a person using assistive technology. To evaluate the agent itself, try the [skill scenarios](tests/evaluation-scenarios.md) in a fresh session.

## Contribute

[Find a good first issue](https://github.com/xezom-labs/xezom-web-accessibility/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) · [See where help is wanted](https://github.com/xezom-labs/xezom-web-accessibility/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22)

**Your experience using a website is enough to contribute.** [Describe an accessibility barrier](https://github.com/xezom-labs/xezom-web-accessibility/issues/new?template=accessibility.yml) or [suggest a change](https://github.com/xezom-labs/xezom-web-accessibility/issues/new/choose). A sentence in plain text is welcome. Omit private information. No code, screenshots or medical details are needed.

See [contributing and local checks](CONTRIBUTING.md), [evaluation scenarios](tests/evaluation-scenarios.md), our [code of conduct](CODE_OF_CONDUCT.md) and [private security reporting](SECURITY.md).

Maintained by [Xezom](https://www.xezom.com/). See the [changelog](CHANGELOG.md) or explore the [macOS agent skill](https://github.com/xezom-labs/xezom-macos-accessibility) for SwiftUI and AppKit.
