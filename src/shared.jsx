import React from 'react';
import {useLocation} from 'react-router-dom';
export function useReveal() {
  const location = useLocation();

  React.useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      // Reveal long case-study sections as soon as they enter the viewport.
      // A high intersection threshold can never be reached by very tall sections.
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' }
    );

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [location.pathname]);
}

export function CaseStudyImage({ src, alt, mode = 'standard', className = '', loading = 'lazy', showHint = true }) {
  const scrollable = mode === 'scroll' || mode === 'portrait-scroll';
  const portrait = mode === 'portrait-scroll';
  const classes = ['case-study-evidence', className, scrollable ? 'is-scrollable' : '', portrait ? 'is-portrait' : ''].filter(Boolean).join(' ');

  return (
    <figure className={classes}>
      <div
        className="case-study-evidence-viewport"
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined}
        aria-label={scrollable ? `${alt}. Scroll inside this frame to inspect the full screenshot.` : undefined}
      >
        <img className="case-study-evidence-image" src={src} alt={alt} loading={loading} decoding="async" />
      </div>
      <figcaption className="case-study-evidence-hint">{scrollable && showHint && <span>Scroll to preview · </span>}<a href={src} target="_blank" rel="noopener noreferrer">Open full-size screenshot <span aria-hidden="true">↗</span></a></figcaption>
    </figure>
  );
}

