# Give the page a usable outline

Inspect the whole rendered document before choosing a heading level or landmark for a component. A reusable card rarely knows whether its parent is a page, section or subsection.

1. **Match meaning.** A set of opening hours can be a description list pairing days with times. A collection of products might be a list. Use a plain container for layout when no semantic element fits. Do not turn every wrapper into a section.
2. **Name the topics.** Give the main topic a clear heading. Choose child ranks by nesting and sibling ranks by relationship. Return to a shallower rank when a subsection ends. Style with CSS independently. One clear page-level heading is a useful convention. WCAG does not impose an exact count of h1 elements.
3. **Expose the major regions.** Use a page header, navigation for major link groups, one visible main area and a page footer as appropriate. A header inside an article serves that article. Keep the page shell in its owner when inserting a component. Avoid redundant landmark roles on native elements.
4. **Distinguish navigation.** If different navigation groups need labels, use a visible heading with `aria-labelledby` or a concise `aria-label` such as “Products”. Avoid repeating the word “navigation” in the name. Give identical repeated link sets consistent names.

In [the bakery page](../assets/bakery.html), read the headings in isolation and follow the price link. When adapting just the hours, copy the heading and list into the existing main area and adjust the rank. Inspect whether the heading list and regions still describe the page.

[WCAG 1.3.1](https://www.w3.org/TR/WCAG22/#info-and-relationships) covers programmatic structure and [2.4.6](https://www.w3.org/TR/WCAG22/#headings-and-labels) addresses descriptive headings and labels. The [WAI page structure tutorial](https://www.w3.org/WAI/tutorials/page-structure/) gives implementation options.
