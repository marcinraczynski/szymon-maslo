/**
 * Newsletter: narzędzie niewybrane. Formularze mają zwykły `action`, który można podmienić
 * w HTML (np. na adres z MailerLite / Brevo). Dopóki `data-newsletter-mock` jest ustawiony,
 * nic nie jest wysyłane: walidacja, log w konsoli i stan „wysłano” (atrapa).
 *
 * Dwa warianty:
 * - pasek / formularz w karcie CTA (`[data-newsletter]`): pole e-mail + przycisk,
 * - karta zapisu (`[data-nl-card]`): pole e-mail, zgoda, ekran podziękowania, „Zapisz inny adres”.
 * Obie wysyłają zdarzenie `newsletter:submit` z `{ email, source }` (pod integrację, Tommy).
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const log = (form, detail) => {
  console.info('[newsletter] zapis (atrapa, nic nie zostało wysłane)', detail);
  form.dispatchEvent(new CustomEvent('newsletter:submit', { bubbles: true, detail }));
};
const source = (form) => form.dataset.source || location.pathname;

export function initNewsletter(form) {
  if (!form || !form.hasAttribute('data-newsletter-mock')) return;
  const sent = document.createElement('p');
  sent.className = 'newsletter__sent';
  sent.setAttribute('role', 'status');
  sent.tabIndex = -1;
  sent.innerHTML = 'Dziękuję. <b>Do zobaczenia w&nbsp;skrzynce.</b>';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.elements.email.value.trim();
    log(form, { email, source: source(form) });
    // komunikat zajmuje miejsce formularza (ta sama komórka siatki)
    form.replaceWith(sent);
    sent.focus({ preventScroll: true });
  });
}

export function initNewsletterCard(form) {
  if (!form) return;
  const step = form.querySelector('[data-nl-step="form"]');
  const done = form.querySelector('[data-nl-step="done"]');
  const email = form.elements.email;
  const consent = form.elements.consent;
  const err = (name, msg) => {
    const field = form.elements[name];
    const box = form.querySelector(`[data-nl-error="${name}"]`);
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (box) box.textContent = msg;
    return !msg;
  };
  const checkEmail = () => err('email', EMAIL.test(email.value.trim()) ? '' : 'Podaj poprawny adres e-mail.');
  const checkConsent = () => err('consent', consent.checked ? '' : 'Zaznacz zgodę, żeby się zapisać.');
  email.addEventListener('blur', () => { if (email.value) checkEmail(); });
  email.addEventListener('input', () => { if (email.getAttribute('aria-invalid') === 'true') checkEmail(); });
  consent.addEventListener('change', checkConsent);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const okE = checkEmail();
    const okC = checkConsent();
    if (!okE) { email.focus(); return; }
    if (!okC) { consent.focus(); return; }
    if (!form.hasAttribute('data-newsletter-mock')) { form.submit(); return; }
    log(form, { email: email.value.trim(), consent: true, source: source(form) });
    step.hidden = true;
    done.hidden = false;
    done.querySelector('[data-nl-heading]')?.focus();
  });
  form.querySelector('[data-nl-again]')?.addEventListener('click', () => {
    form.reset();
    ['email', 'consent'].forEach((n) => err(n, ''));
    done.hidden = true;
    step.hidden = false;
    email.focus();
  });
}
