import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY, HOME_HERO_SLIDES } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';
import './HeroCarousel.css';

const slideLinks = [
  { primary: '/register', secondary: '/contact' },
  { primary: '/services', secondary: '/about' },
  { primary: '/contact', secondary: '/security' },
];

const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 8000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi]);

  return (
    <div className="hero-carousel-wrapper">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {HOME_HERO_SLIDES.map((slide, index) => (
            <div className="embla__slide" key={slide.id}>
              <div className="slide-background" aria-hidden="true">
                <img
                  className="slide-background__img"
                  src={MARKETING_IMAGES.home.hero[index]}
                  alt=""
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                />
                <div className="slide-overlay" />
              </div>

              <div className="slide-content container">
                <motion.div
                  className="slide-content-inner max-w-2xl"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mkt-badge">
                    <span className="mkt-badge__dot" aria-hidden="true" />
                    <span>{COMPANY.heroEyebrow}</span>
                    <span className="mkt-badge__sep" aria-hidden="true" />
                    <span className="mkt-badge__muted">{COMPANY.businessHours}</span>
                  </div>

                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-subtitle">{slide.subtitle}</p>

                  <div className="slide-actions">
                    <Link to={slideLinks[index].primary} className="mkt-btn mkt-btn--primary">
                      {slide.ctaPrimary}
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                    <Link
                      to={slideLinks[index].secondary}
                      className="mkt-btn mkt-btn--outline-light"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      {slide.ctaSecondary}
                    </Link>
                  </div>
                  <p className="mkt-btn__subtext">
                    Free consultation. No commitment. Published terms before activation.
                  </p>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-nav-container container">
        <div className="carousel-dots" role="tablist" aria-label="Hero slides">
          {HOME_HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selectedIndex === index}
              aria-label={`Go to slide ${index + 1}`}
              className={`carousel-dot${selectedIndex === index ? ' carousel-dot--active' : ''}`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
        <div className="carousel-arrows">
          <button type="button" className="carousel-btn" onClick={scrollPrev} aria-label="Previous slide">
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>
          <button type="button" className="carousel-btn" onClick={scrollNext} aria-label="Next slide">
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
