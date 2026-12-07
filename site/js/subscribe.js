/* subscribe.js — sends the footer "Subscribe" email to Kit (the newsletter service).
 *
 * The footer form keeps the site's own design; this script only takes the email
 * and posts it to Kit's form endpoint. Kit stores the address, sends the
 * confirm-your-subscription email (double opt-in) and handles unsubscribes.
 * Nothing is stored on this site.
 *
 * Uses event delegation on `document`, so it keeps working after the page's
 * templating re-renders the footer. Feedback uses the browser's own validation
 * bubble (errors) and the field's placeholder (SENDING… / success), which re-renders don't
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

    /* sending state: the field itself says SENDING… (the button alone looked unchanged) */
    const idle = email.placeholder;
    form.dataset.sending = '1';
    button.disabled = true;
    button.style.opacity = '0.3';
    email.value = '';
    email.placeholder = 'SENDING…';
    email.readOnly = true;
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
      email.readOnly = false;
      email.value = value;                    /* give the address back so they can retry */
      email.placeholder = idle;
      say(email, 'Could not subscribe right now. Please try again in a moment.');
    } finally {
      delete form.dataset.sending;
      email.readOnly = false;
      button.disabled = false;
      button.style.opacity = '';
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

  /* coming back from Kit's confirm link (redirect set to ?subscribed=1):
     after the opening loader, a black strip under the sticky header for 6 s, then the flag is removed
     from the address bar so a reload or a shared link doesn't show it again. */
  if (/[?&]subscribed=1/.test(location.search)) {
    const showStrip = () => {
      const msg = "You're subscribed. The first digest arrives next month.";
      live.textContent = msg;
      const head = document.querySelector('header');
      const top = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
      const strip = document.createElement('div');
      strip.setAttribute('role', 'status');
      strip.textContent = '✓ ' + msg;
      strip.style.cssText = 'position:fixed;left:0;right:0;top:' + top + 'px;z-index:11;background:#111;color:#fff;'
        + "font:400 12px/1.45 'IBM Plex Mono',monospace;letter-spacing:.03em;text-transform:uppercase;"
        + 'padding:10px 16px;text-align:center;transition:opacity .4s ease,transform .4s ease;cursor:pointer';
      const hide = () => { strip.style.opacity = '0'; strip.style.transform = 'translateY(-6px)'; setTimeout(() => strip.remove(), 450); };
      strip.addEventListener('click', hide);              /* tap to dismiss early */
      document.body.appendChild(strip);
      setTimeout(hide, 6000);
      history.replaceState(null, '', location.pathname + location.search.replace(/([?&])subscribed=1&?/, '$1').replace(/[?&]$/, '') + location.hash);
    };
    /* the opening loader (js/loader.js) covers the page first; wait until it slides away */
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('sc-loader')) window.addEventListener('sciteka-loaded', showStrip, { once: true });
      else showStrip();
    });
  }
})();
