import { useEffect } from 'react';

const revealClasses = ['reveal-pending', 'reveal-visible', 'reveal-left', 'reveal-right', 'reveal-up', 'reveal-pop'];

const ScrollReveal = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const observed = new WeakSet<Element>();
    const timers = new Set<number>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        element.classList.add('reveal-visible');
        const delay = Number(element.dataset.revealDelay || 0);
        const timer = window.setTimeout(() => {
          element.classList.remove(...revealClasses);
          element.style.removeProperty('--reveal-delay');
          timers.delete(timer);
        }, 850 + delay);
        timers.add(timer);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    const register = (root: ParentNode) => {
      const elements = root instanceof HTMLElement && root.matches('[data-reveal]')
        ? [root]
        : Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
      elements.forEach(element => {
        if (observed.has(element)) return;
        observed.add(element);
        const direction = element.dataset.reveal || 'up';
        element.classList.add('reveal-pending', `reveal-${direction}`);
        element.style.setProperty('--reveal-delay', `${element.dataset.revealDelay || 0}ms`);
        observer.observe(element);
      });
    };

    register(document);
    const mutations = new MutationObserver(entries => {
      entries.forEach(entry => entry.addedNodes.forEach(node => {
        if (node instanceof HTMLElement) register(node);
      }));
    });
    mutations.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      timers.forEach(timer => window.clearTimeout(timer));
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
        element.classList.remove(...revealClasses);
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, []);

  return null;
};

export default ScrollReveal;
