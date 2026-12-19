# Contributing to Xezom Web Accessibility

Tell us what you wanted to accomplish, what happened and what would have helped. You can [open an issue](https://github.com/xezom-labs/xezom-web-accessibility/issues/new/choose) for an accessibility barrier, bug, idea, documentation, localization or testing feedback. Use fictional examples. A few words are enough. No diagnosis, code or recording is required.

Follow the [code of conduct](CODE_OF_CONDUCT.md) and [report security concerns privately](SECURITY.md). Xezom maintains this skill for accessible web development. Keep commercial dependencies, formal audits and certification outside its scope.

## Propose a change

1. Small corrections are welcome directly. Discuss new dependencies, behavior or selection changes first.
2. Fork the project, branch from main and make one focused change. GitHub’s web editor works for small documentation edits. Keep all resources usable from a standalone checkout.
3. Cite the relevant standard or platform documentation. Distinguish requirements from recommendations. For a fix, include a case that would have caught it.
4. Open a pull request to main. Explain the task, what you checked and anything still unknown. Only submit work you can contribute under the [MIT license](LICENSE).

## Run relevant checks

Run these commands from the repository root. Feedback and documentation contributors may simply describe their read-through.

```sh
ruby scripts/validate.rb
```

Ruby with its YAML library checks metadata, expected files, issue forms and local Markdown links. For example changes, use Node.js 22 or 24 with npm and run the following. This installs test-only dependencies and downloads a Chromium headless browser. On Linux you may also need the browser’s system dependencies.

```sh
cd tests
npm ci --ignore-scripts
./node_modules/.bin/playwright install chromium --only-shell
npm test
```

The [calculator test](tests/examples.cjs) opens the local pages, checks selected role and name matches, keyboard interaction, example colors and focus styles at two widths. Its contrast calculation assumes opaque backgrounds and the supplied example layout. The [pickup test](tests/pickup.cjs) checks disclosure state, resize behavior, dialog dismissal, error recovery, duplicate submissions, simulated reduced motion, larger root text and the script-free fallback. Separately inspect visible focus at edges. Actual spoken output and alternative input need direct observation.

The [workflow test](tests/workflows.cjs) checks enlarged text and spacing at 320 CSS pixels, script-free prices, late errors after a focus change, tabs, search races, sorting and an actual loopback POST. It injects test-only axe-core into selected states, prints incomplete checks for review and verifies a missing label is detected in a disposable page. Only Chromium inspects the selected tab through the browser accessibility tree. WebKit starts with programmatic tab focus because keyboard preferences vary. To repeat this suite in two more engines, run these commands from `tests`.

```sh
./node_modules/.bin/playwright install firefox webkit
node workflows.cjs firefox webkit
```

For instruction changes, try the [evaluation scenarios](tests/evaluation-scenarios.md) in fresh conversations. Share the revision, host and observations without private project details.

## Review and credit

The read-only GitHub Actions job checks the package and examples. Maintainers inspect changes, including workflows and agent instructions, before approving first-time runs. They may ask for changes or explain why a proposal falls outside scope. Passing checks cover only what ran.

Maintainers preserve contributor attribution, respect requests to skip extra recognition and ask before naming anyone beyond public contributions. Record user-visible changes in the changelog. Use semantic versions with patch releases for fixes, minor releases for compatible additions and major releases for breaking changes. Maintainers publish annotated tags and release notes.
