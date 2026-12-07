/* subscribe.js — sends the footer "Subscribe" email to Kit (the newsletter service).
 *
 * The footer form keeps the site's own design; this script only takes the email
 * and posts it to Kit's form endpoint. Kit stores the address, sends the
 * confirm-your-subscription email (double opt-in) and handles unsubscribes.
 * Nothing is stored on this site.
 *
 * Uses event delegation on `document`, so it keeps working after the page's
 * templating re-renders the footer. Feedback uses the browser's own validation
 * bubble (errors) and the field's placeholder (success), which re-renders don't
 * break mid-message; a hidden live region reads the result to screen readers.
 */
(() => {
  const KIT_FORM = 'https://app.kit.com/forms/10296648/subscriptions';   /* Kit form "Sciteka footer" */
  const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const live = document.createElement('div');
  live.setAttribute('aria-live', 'polite');
  live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(live));

  const formOf = (el) => { const f = el && el.closest && el.closest('form'); return f && f.querySelector('#em') ? f : null; };

  const say = (input, msg) => {               /* error: native bubble on the field that needs fixing */
    input.setCustomValidity(msg);
    input.reportValidity();
    live.textContent = msg;
    input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
  };

  async function send(form) {
    const email = form.querySelector('#em');
    const consent = form.querySelector('input[type="checkbox"]');
    const button = form.querySelector('button[aria-label="Subscribe"]');
    const value = email.value.trim();

    if (!EMAIL_OK.test(value)) return say(email, 'Enter a valid email address.');
    if (consent && !consent.checked) { consent.setCustomValidity('Tick the box to agree to be contacted.'); consent.reportValidity(); live.textContent = 'Tick the box to agree to be contacted.'; consent.addEventListener('change', () => consent.setCustomValidity(''), { once: true }); return; }
    if (form.dataset.sending) return;

    form.dataset.sending = '1';
    button.disabled = true;
    try {
      const body = new FormData();
      body.append('email_address', value);
      const res = await fetch(KIT_FORM, { method: 'POST', body, headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status === 'failed') throw new Error((data.errors && data.errors.messages && data.errors.messages[0]) || 'failed');
      email.value = '';
      email.placeholder = 'CHECK YOUR INBOX TO CONFIRM';
      if (consent) consent.checked = false;
      live.textContent = 'Almost done: check your inbox and confirm your subscription.';
    } catch (err) {
      say(email, 'Could not subscribe right now. Please try again in a moment.');
    } finally {
      delete form.dataset.sending;
      button.disabled = false;
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('button[aria-label="Subscribe"]');
    const form = formOf(btn);
    if (form) { e.preventDefault(); send(form); }
  });
  document.addEventListener('submit', (e) => {       /* Enter in the email field */
    const form = formOf(e.target);
    if (form) { e.preventDefault(); send(form); }
  }, true);

  /* coming back from Kit's confirm link (redirect set to ?subscribed=1) */
  if (/[?&]subscribed=1/.test(location.search)) {
    document.addEventListener('DOMContentLoaded', () => { live.textContent = 'Subscription confirmed. Thank you.'; });
  }
})();
