import { animate, inView } from 'motion';

const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if (revealNodes.length > 0) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealAll = () => {
    revealNodes.forEach((node) => node.classList.add('is-revealed'));
  };

  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    revealAll();
  } else {
    document.documentElement.classList.add('js-reveal');
    revealNodes.forEach((node, index) => {
      const delay = Math.min(index % 4, 3) * 0.06;
      node.style.setProperty('--reveal-delay', `${Math.round(delay * 1000)}ms`);

      inView(
        node,
        () => {
          node.classList.add('is-revealed');
          animate(
            node,
            { opacity: [0, 1], transform: ['translateY(14px)', 'translateY(0px)'] },
            { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
          );
        },
        { margin: '0px 0px -8% 0px' },
      );
    });

    // Safety net for tall viewports / fast scrolls
    window.setTimeout(() => {
      revealNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          node.classList.add('is-revealed');
        }
      });
    }, 350);
  }
}
