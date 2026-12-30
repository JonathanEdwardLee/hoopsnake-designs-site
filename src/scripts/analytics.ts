type GtagFn = (...args: unknown[]) => void;

export function track(eventName: string, service?: string): void {
  const gtag = (window as Window & { gtag?: GtagFn }).gtag;
  if (typeof gtag !== 'function') {
    return;
  }
  try {
    gtag('event', eventName, service ? { service } : {});
  } catch {
    // Analytics must never interrupt a customer request.
  }
}

document.querySelectorAll<HTMLAnchorElement>('a[href="#project-review"]').forEach((link) => {
  link.addEventListener('click', () => {
    track('cta_start_project');
  });
});

document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
  if (link.textContent?.trim() !== 'View public project') {
    return;
  }
  link.addEventListener('click', () => {
    track('portfolio_project_click');
  });
});
