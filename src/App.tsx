import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';

const COLLAGE_PHOTOS = [
  {
    webpDesktop: '/images/collage-necklace.webp',
    webpMobile: '/images/collage-necklace-mobile.webp',
    fallback: '/images/collage-necklace.jpg',
    width: 640,
    height: 853,
    alt: 'Close-up of handcrafted antique 22k gold and uncut Polki Kundan necklace on dark oxblood velvet',
    variant: 'collage-item--tall',
  },
  {
    webpDesktop: '/images/collage-hands.webp',
    webpMobile: '/images/collage-hands-mobile.webp',
    fallback: '/images/collage-hands.jpg',
    width: 640,
    height: 853,
    alt: 'Graceful hand wearing an heirloom antique gold and Polki statement ring against burgundy silk',
    variant: 'collage-item--top',
  },
  {
    webpDesktop: '/images/collage-earrings.webp',
    webpMobile: '/images/collage-earrings-mobile.webp',
    fallback: '/images/collage-earrings.jpg',
    width: 640,
    height: 853,
    alt: 'Heritage Indian Kundan Polki drop earrings resting on dark maroon silk fabric',
    variant: 'collage-item--bottom',
  },
] as const;

export function App() {
  const frameRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Fast, subtle hero settle (420ms) — visible immediately with zero blank screen
      tl.fromTo(
        '.hero-photo',
        { scale: 1.035 },
        { scale: 1, duration: 0.45, ease: 'power2.out' },
        0,
      )
        .to(
          '.brand-lockup',
          { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' },
          0.18,
        )
        .to(
          '.hero-title__inner',
          { y: '0%', opacity: 1, duration: 1.1, stagger: 0.12, ease: 'power4.out' },
          0.3,
        )
        .to(
          '.hero-description',
          { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          0.58,
        )
        .to(
          '.hero-heritage-line',
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          0.7,
        )
        .to(
          '.collage-item',
          { opacity: 1, y: 0, duration: 1.05, stagger: 0.14, ease: 'power3.out' },
          0.52,
        )
        .to(
          '.editorial-footer',
          { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' },
          0.86,
        );
    }, frameRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="page-shell">
      <main
        ref={frameRef}
        className="editorial-frame"
        aria-label="Ghadsiram Banwarilal and Sons — Coming Soon"
      >
        {/* Full-bleed luxury jewellery campaign photograph */}
        <div className="hero-photo-layer" aria-hidden="true">
          <picture>
            <source
              type="image/webp"
              media="(max-width: 768px)"
              srcSet="/images/hero-campaign-mobile.webp"
            />
            <source type="image/webp" srcSet="/images/hero-campaign.webp" />
            <img
              src="/images/hero-campaign.jpg"
              alt="Editorial luxury campaign photograph of Indian antique gold and Polki jewellery on dark maroon silk"
              className="hero-photo"
              width={1344}
              height={756}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* Soft directional shadow wash & analog film grain */}
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        {/* Asymmetrical magazine layout */}
        <div className="editorial-content">
          <header className="brand-header">
            <div className="brand-lockup">
              <img
                src="/images/ghadsiram-logo-transparent.png"
                alt="Ghadsiram Banwarilal & Sons emblem"
                className="brand-logo"
              />
              <span className="brand-wordmark">Ghadsiram’s Banwarilal &amp; Sons</span>
            </div>
          </header>

          <section className="hero-copy-col" aria-label="Pre-launch announcement">
            <h1 className="hero-title">
              <span className="hero-title__line">
                <span className="hero-title__inner">A New</span>
              </span>
              <span className="hero-title__line">
                <span className="hero-title__inner">Chapter</span>
              </span>
              <span className="hero-title__line">
                <span className="hero-title__inner">Awaits.</span>
              </span>
            </h1>

            <p className="hero-description">
              A new expression of timeless jewellery.
              <br />
              Inspired by tradition, crafted for the moments that matter.
            </p>

            <p className="hero-heritage-line">
              A century of heritage, now just a click away.
            </p>
          </section>

          <aside className="collage-col" aria-label="Jewellery campaign detail studies">
            {COLLAGE_PHOTOS.map((photo) => (
              <figure key={photo.webpDesktop} className={`collage-item ${photo.variant}`}>
                <div className="collage-media">
                  <picture>
                    <source
                      type="image/webp"
                      media="(max-width: 768px)"
                      srcSet={photo.webpMobile}
                    />
                    <source type="image/webp" srcSet={photo.webpDesktop} />
                    <img
                      src={photo.fallback}
                      alt={photo.alt}
                      className="collage-img"
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  </picture>
                </div>
              </figure>
            ))}
          </aside>

          <footer className="editorial-footer">
            <span className="editorial-footer__rule" aria-hidden="true" />
            <span className="editorial-footer__text">Launching Soon</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
