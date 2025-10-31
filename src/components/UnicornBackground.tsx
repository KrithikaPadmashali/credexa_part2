import { useEffect, useRef } from 'react';

export default function UnicornBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const usDiv = document.createElement('div');
    usDiv.setAttribute('data-us-project', 'FaCyUxtsqUJM9PRCLzcE');
    usDiv.style.width = '100%';
    usDiv.style.height = '100%';
    container.appendChild(usDiv);

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.text = `!function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();`;
    document.body.appendChild(script);

    const selectors = [
      '[data-us-project] .unicorn-studio-credit',
      '[data-us-project] .us-credit',
      '[data-us-project] .made-with-unicorn-studio',
      '[data-us-project] .unicornstudio-badge',
      '[data-us-project] .us-badge',
      '[data-us-project] a[href*="unicorn.studio"]',
    ];

    const removeBadges = () => {
      try {
        selectors.forEach((sel) => {
          const nodes = document.querySelectorAll(sel);
          nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
        });
        const all = container.querySelectorAll('*');
        all.forEach((el) => {
          if (el.textContent && /made with unicorn\.studio/i.test(el.textContent)) {
            el.remove();
          }
        });
      } catch (e) {
        // ignore
      }
    };

    const observer = new MutationObserver((_mutations) => {
      removeBadges();
    });
    observer.observe(container, { childList: true, subtree: true });

    const timeouts: any[] = [];
    [500, 1200, 2500].forEach((t) => {
      const id = window.setTimeout(removeBadges, t);
      timeouts.push(id);
    });

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      if (usDiv.parentNode) usDiv.parentNode.removeChild(usDiv);
      observer.disconnect();
      timeouts.forEach((id) => clearTimeout(id));
    };
  }, []);

<div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
};