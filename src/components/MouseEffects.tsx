import { useEffect, useRef } from 'react';

const interactiveSelector = 'a, button, [role="button"], .interactive-surface';

const MouseEffects = () => {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const orb = orbRef.current;
    if (!orb || !finePointer.matches || reducedMotion.matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let frame = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      orb.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      orb.dataset.visible = 'true';

      const root = document.documentElement;
      root.style.setProperty('--pointer-x', `${event.clientX}px`);
      root.style.setProperty('--pointer-y', `${event.clientY}px`);

      const element = event.target instanceof Element ? event.target : null;
      const interactive = element?.closest(interactiveSelector);
      orb.dataset.active = interactive ? 'true' : 'false';

      const surface = element?.closest<HTMLElement>('.interactive-surface');
      if (surface) {
        const bounds = surface.getBoundingClientRect();
        surface.style.setProperty('--local-x', `${event.clientX - bounds.left}px`);
        surface.style.setProperty('--local-y', `${event.clientY - bounds.top}px`);
      }
    };

    const hide = () => {
      orb.dataset.visible = 'false';
      orb.dataset.active = 'false';
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', hide);
    frame = window.requestAnimationFrame(render);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', hide);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={orbRef} className="cursor-orb" aria-hidden="true"><span /></div>;
};

export default MouseEffects;
