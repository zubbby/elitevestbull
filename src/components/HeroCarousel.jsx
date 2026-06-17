import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useCallback } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY } from '../content/company';
import { HOME_HERO_SLIDES } from '../content/company';
import { MARKETING_IMAGES } from '../content/company';
import './HeroCarousel.css';

const slideLinks = [
  { primary: '/register', secondary: '/plans' },
  { primary: '/services', secondary: '/about' },
  { primary: '/contact', secondary: '/security' },
];

const HeroCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 8000, stopOnInteraction: false }),
  ]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="hero-carousel-wrapper">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {HOME_HERO_SLIDES.map((slide, index) => (
            <div className="embla__slide" key={slide.id}>
              <div
                className="slide-background"
                style={{ backgroundImage: `url(${MARKETING_IMAGES.home.hero[index]})` }}
              >
                <div className="slide-overlay" aria-hidden="true" />
                <div className="slide-overlay-fade" aria-hidden="true" />
              </div>

              <div className="slide-content container h-full flex items-center">
                <motion.div
                  className="slide-content-inner max-w-2xl"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="slide-eyebrow">{COMPANY.heroEyebrow}</p>
                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-subtitle">{slide.subtitle}</p>
                  <div className="slide-actions">
                    <Link to={slideLinks[index].primary} className="mkt-btn mkt-btn--primary">
                      {slide.ctaPrimary}
                    </Link>
                    <Link
                      to={slideLinks[index].secondary}
                      className="mkt-btn mkt-btn--outline-light"
                    >
                      {slide.ctaSecondary}
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-nav-container container">
        <div className="flex gap-4">
          <button type="button" className="carousel-btn" onClick={scrollPrev} aria-label="Previous slide">
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
          <button type="button" className="carousel-btn" onClick={scrollNext} aria-label="Next slide">
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
