// Links and directions start visible. Only expose controls once they work.
function setupNavigation(nav) {
  const compact = window.matchMedia('(max-width: 36em)');
  const toggle = nav.querySelector('#toggle');
  const links = nav.querySelector('#links');

  function display(open) {
    toggle.setAttribute('aria-expanded', String(open));
    links.hidden = !open;
  }

  function syncLayout() {
    if (compact.matches) {
      toggle.hidden = false;
      display(links.contains(document.activeElement));
    } else {
      display(true);
      if (document.activeElement === toggle) links.querySelector('a').focus();
      toggle.hidden = true;
    }
  }

  toggle.addEventListener('click', () => display(links.hidden));
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !links.hidden) {
      toggle.focus();
      display(false);
    }
  });
  compact.addEventListener('change', syncLayout);
  syncLayout();
}

function setupHelp(dialog) {
  if (typeof dialog.showModal !== 'function') return;
  const opener = document.querySelector('#show-help');
  opener.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('#help-body').append(document.querySelector('#directions'));
  opener.hidden = false;
}

function setupPickup(form, submitPickup) {
  const customer = form.elements.namedItem('customer');
  const slot = form.elements.namedItem('slot');
  const save = form.querySelector('#save');
  const status = document.querySelector('#result');
  let pending = false;
  let saved = false;

  function describe(field, message) {
    const error = document.getElementById(field.id + '-error');
    error.textContent = message;
    error.hidden = !message;
    const ids = field === slot ? ['hint'] : [];
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      ids.push(error.id);
    } else {
      field.removeAttribute('aria-invalid');
    }
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  }

  function setPending(value) {
    pending = value;
    customer.readOnly = value;
    slot.disabled = value;
    // Keep the button focusable. The submit handler enforces availability.
    save.setAttribute('aria-disabled', String(pending || saved));
  }

  for (const field of [customer, slot]) {
    field.addEventListener('input', () => {
      describe(field, '');
      if (saved) {
        saved = false;
        save.setAttribute('aria-disabled', 'false');
      }
      status.textContent = '';
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || saved) return;
    const draft = { customer: customer.value.trim(), slot: slot.value };
    describe(customer, draft.customer ? '' : 'Enter a pickup name.');
    describe(slot, draft.slot ? '' : 'Choose a pickup time.');
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) {
      status.textContent = 'Please correct the fields marked with errors.';
      invalid.focus();
      return;
    }

    if (document.activeElement === slot) save.focus();
    const startFocus = document.activeElement;
    // Returning to Save after a detour is a new focus decision.
    let mayFocusError = form.contains(startFocus);
    const preserveFocus = () => { mayFocusError = false; };
    form.addEventListener('focusout', preserveFocus);
    window.addEventListener('blur', preserveFocus);
    setPending(true);
    status.textContent = 'Saving pickup…';
    try {
      const response = await submitPickup(draft);
      if (response.full) {
        describe(slot, draft.slot + ' is full. Choose a different time.');
        if (mayFocusError && document.activeElement === startFocus) {
          status.textContent = '';
          slot.disabled = false;
          slot.focus();
        } else {
          status.textContent = 'Pickup could not be saved. Check the pickup time.';
        }
      } else {
        saved = true;
        status.textContent = 'Demo saved for ' + draft.customer + ' at ' + draft.slot + '.';
      }
    } catch {
      status.textContent = 'Service unavailable. Your entries are still here. Try Save pickup again.';
    } finally {
      form.removeEventListener('focusout', preserveFocus);
      window.removeEventListener('blur', preserveFocus);
      setPending(false);
    }
  });
  form.noValidate = true;
  document.querySelector('#fallback').hidden = true;
  form.hidden = false;
}

// This local simulation makes no request. Fail the first 11 am attempt only.
let outage = true;
async function demoPickup(draft) {
  await new Promise(resolve => setTimeout(resolve, 600));
  if (draft.slot === '11 am' && outage) {
    outage = false;
    throw new Error('Simulated outage');
  }
  return { full: draft.slot === '9 am' };
}

setupNavigation(document.querySelector('nav'));
setupHelp(document.querySelector('dialog'));
setupPickup(document.querySelector('#pickup'), draft => demoPickup(draft));
