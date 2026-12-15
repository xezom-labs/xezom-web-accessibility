# Name the action and keep its behavior

| Intent | Starting point | Check |
| --- | --- | --- |
| Visit a destination | An anchor with a real href and meaningful text | Follow it with Enter. Does the destination match the promise? |
| Perform an action here | A button with type="button" inside a form | Space and Enter activate it without submitting the form. |
| Submit a choice | A submit button and one form submission path | Keyboard and pointer activation use the same operation once. |
| Choose one of a few values | A labeled select or named radio group with a fieldset and legend | Find the group, individual choices and selected value separately. |

A style, role or click handler alone cannot supply all of these behaviors. Before adding ARIA, check the [permitted roles and attributes in HTML](https://www.w3.org/TR/html-aria/). Preserve native keyboard behavior. Avoid nesting interactive elements.

## Follow the name to its source

Prefer a visible text label. An `aria-label` or `aria-labelledby` can override existing button text. If a button says “Calculate price” but its computed name is “Submit”, remove the conflicting override. For visible text labels, include their text in the accessible name. Putting it first is a helpful convention for voice input. For an action with no visible text, supply a concise action name in the project’s language.

Keep a visible label for each field after it has a value. Connect a label’s `for` to the field’s unique `id` or wrap one labelable control. A placeholder disappears. A field’s submitted name and current value serve different purposes from its accessible name. In a repeated component, generate stable associations for each instance. Check that selecting the second label targets the second field.

[The price estimator](../assets/estimate.html) uses a native select and submit button. When adapting it, keep calculation on the form’s submit event and remove obsolete click handlers. Check the selected quantity, the calculated amount and the field’s name independently.

Use the [HTML form standard](https://html.spec.whatwg.org/multipage/forms.html), [Accessible Name computation](https://www.w3.org/TR/accname-1.1/) and [WCAG Label in Name](https://www.w3.org/TR/WCAG22/#label-in-name). See [WAI labeling examples](https://www.w3.org/WAI/tutorials/forms/labels/) for alternatives.
