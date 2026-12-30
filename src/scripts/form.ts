import { track } from './analytics';
import { validateClientForm } from '@/lib/form-validation';

const root = document.querySelector<HTMLElement>('[data-review-root]');
if (root) {
  const form = root.querySelector<HTMLFormElement>('[data-review-form]');
  const status = root.querySelector<HTMLElement>('[data-form-status]');
  const errorSummary = root.querySelector<HTMLElement>('[data-form-error-summary]');
  const success = root.querySelector<HTMLElement>('[data-form-success]');
  const submitButton = root.querySelector<HTMLButtonElement>('[data-form-submit]');
  const tierBanner = root.querySelector<HTMLElement>('[data-selected-tier-banner]');
  const tierLabelNode = root.querySelector<HTMLElement>('[data-selected-tier-label]');
  const clearTierButton = root.querySelector<HTMLButtonElement>('[data-clear-tier]');
  const tierInput = form?.querySelector<HTMLInputElement>('[data-tier-input]');
  const nameInput = form?.querySelector<HTMLInputElement>('[name="name"]');
  const messageInput = form?.querySelector<HTMLTextAreaElement>('[name="message"]');

  let service = 'general';
  let activePrefillPrefix = '';

  const setStatus = (message: string, tone: 'neutral' | 'success' | 'error' = 'neutral') => {
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone === 'neutral' ? '' : tone;
  };

  const clearFieldErrors = () => {
    form?.querySelectorAll('[data-field-error]').forEach((node) => {
      node.textContent = '';
    });
    form?.querySelectorAll('[name]').forEach((node) => {
      if (node instanceof HTMLElement) {
        node.removeAttribute('aria-invalid');
        node.removeAttribute('aria-describedby');
      }
    });
    if (errorSummary) {
      errorSummary.hidden = true;
      errorSummary.textContent = '';
    }
  };

  const applyFieldErrors = (fieldErrors: Record<string, string>) => {
    clearFieldErrors();
    const summaryItems: string[] = [];

    for (const [field, message] of Object.entries(fieldErrors)) {
      if (field === 'website') continue;

      const control = form?.querySelector<HTMLElement>(`[name="${field}"]`);
      const errorNode = form?.querySelector<HTMLElement>(`[data-field-error="${field}"]`);
      if (control) {
        control.setAttribute('aria-invalid', 'true');
        if (errorNode) {
          control.setAttribute('aria-describedby', errorNode.id);
        }
      }
      if (errorNode) {
        errorNode.textContent = message;
      }
      summaryItems.push(message);
    }

    if (errorSummary && summaryItems.length > 0) {
      errorSummary.hidden = false;
      errorSummary.textContent = summaryItems.join(' ');
    }
  };

  const selectOfferTier = (label: string, prefillLine: string) => {
    if (form && form.hidden) {
      form.hidden = false;
      if (success) success.hidden = true;
      setStatus('');
    }

    if (tierInput) {
      tierInput.value = label;
    }
    if (tierLabelNode) {
      tierLabelNode.textContent = label;
    }
    if (tierBanner) {
      tierBanner.hidden = false;
    }

    if (messageInput) {
      const nextPrefix = `${prefillLine}\n\n`;
      const current = messageInput.value;
      if (current.trim() === '') {
        messageInput.value = nextPrefix;
      } else if (activePrefillPrefix && current.startsWith(activePrefillPrefix)) {
        const rest = current.slice(activePrefillPrefix.length);
        messageInput.value = `${nextPrefix}${rest}`;
      } else if (!current.includes(prefillLine)) {
        messageInput.value = `${nextPrefix}${current}`;
      }
      activePrefillPrefix = nextPrefix;
      messageInput.removeAttribute('aria-invalid');
      const messageError = form?.querySelector<HTMLElement>('[data-field-error="message"]');
      if (messageError) messageError.textContent = '';
    }

    root.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (nameInput && nameInput.value.trim() === '') {
      nameInput.focus({ preventScroll: true });
    } else if (messageInput) {
      messageInput.focus({ preventScroll: true });
      const end = messageInput.value.length;
      messageInput.setSelectionRange(end, end);
    }
  };

  document.querySelectorAll<HTMLButtonElement>('[data-offer-select]').forEach((button) => {
    button.addEventListener('click', () => {
      const label = button.dataset.offerLabel?.trim() ?? '';
      const prefill = button.dataset.offerPrefill?.trim() ?? label;
      if (!label) return;
      service = button.dataset.offerId || 'general';
      track('service_selected', service);
      selectOfferTier(label, prefill);
    });
  });

  const initialService = new URLSearchParams(location.search).get('service');
  if (initialService) {
    const choice = [...document.querySelectorAll<HTMLButtonElement>('[data-offer-select]')]
      .find(button => button.dataset.offerId === initialService);
    choice?.click();
  }

  clearTierButton?.addEventListener('click', () => {
    service = 'general';
    if (tierInput) tierInput.value = '';
    if (tierBanner) tierBanner.hidden = true;
    if (tierLabelNode) tierLabelNode.textContent = '';
    if (messageInput && activePrefillPrefix && messageInput.value.startsWith(activePrefillPrefix)) {
      messageInput.value = messageInput.value.slice(activePrefillPrefix.length);
    }
    activePrefillPrefix = '';
  });

  form?.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.getAttribute('name')) return;
    target.removeAttribute('aria-invalid');
    const field = target.getAttribute('name');
    const errorNode = field ? form.querySelector<HTMLElement>(`[data-field-error="${field}"]`) : null;
    if (errorNode) errorNode.textContent = '';
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form || !submitButton) return;

    clearFieldErrors();

    const payload = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const validated = validateClientForm(payload);
    if (!validated.ok) {
      applyFieldErrors(validated.fieldErrors);
      setStatus('Check the highlighted fields and try again.', 'error');
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    submitButton.disabled = true;
    setStatus('Sending inquiry…');

    try {
      const response = await fetch('/api/project-review.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(validated.data),
      });

      const result = (await response.json()) as { ok?: boolean; code?: string };

      if (response.ok && result.ok && result.code === 'received') {
        track('generate_lead', service);
        form.hidden = true;
        if (tierBanner) tierBanner.hidden = true;
        if (success) success.hidden = false;
        setStatus("Message received. I read every inquiry myself and I'll follow up by email with next steps.", 'success');
        return;
      }

      track('inquiry_error', service);
      if (result.code === 'rate_limited') {
        setStatus('Too many submissions right now. Please try again later or email projects@hoopsnakedesigns.com.', 'error');
        return;
      }

      setStatus('Message could not be sent right now. Please try again or email projects@hoopsnakedesigns.com.', 'error');
    } catch {
      track('inquiry_error', service);
      setStatus('Message could not be sent right now. Please try again or email projects@hoopsnakedesigns.com.', 'error');
    } finally {
      submitButton.disabled = false;
    }
  });
}
