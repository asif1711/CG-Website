import React, { useState, useCallback, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { GalleryAlbum } from './galleryData';
import { ShimmeringText } from './ShimmeringText';

interface GalleryFilmHeroProps {
  albums: GalleryAlbum[];
  onSelectAlbum?: (albumId: string) => void;
}

interface FilmSlideProps {
  album: GalleryAlbum;
  index: number;
  activeIndex: number;
  smoothProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
  isFailed: boolean;
  onImageError: (id: string) => void;
  onFocusIndex: (index: number) => void;
  onSelectAlbum?: (albumId: string) => void;
}

const FilmSlide: React.FC<FilmSlideProps> = ({
  album,
  index,
  activeIndex,
  smoothProgress,
  prefersReducedMotion,
  isFailed,
  onImageError,
  onFocusIndex,
  onSelectAlbum,
}) => {
  const isCenter = index === activeIndex;

  // Continuous coverflow transforms driven by scroll progress
  const x = useTransform(smoothProgress, (p) => {
    const offset = index - p;
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;
    const pct = abs <= 1 ? offset * 66 : sign * (66 + (abs - 1) * 50);
    return `${pct}%`;
  });

  const scale = useTransform(smoothProgress, (p) => {
    const abs = Math.abs(index - p);
    return Math.max(0.56, 1 - abs * 0.21);
  });

  const rotateY = useTransform(smoothProgress, (p) => {
    if (prefersReducedMotion) return 0;
    const offset = index - p;
    return Math.max(-30, Math.min(30, -offset * 24));
  });

  // Steep falloff so flanking back cards blend seamlessly into the dark navy stage
  const opacity = useTransform(smoothProgress, (p) => {
    const abs = Math.abs(index - p);
    if (abs <= 0.12) return 1;
    if (abs <= 1) {
      // Smoothly drop from 1.0 -> 0.26 for immediate left/right cards
      const t = (abs - 0.12) / 0.88;
      return 1 - t * 0.74;
    }
    if (abs <= 2) {
      // Smoothly drop from 0.26 -> 0.06 for outer back cards
      const t = abs - 1;
      return 0.26 - t * 0.2;
    }
    if (abs <= 2.4) {
      const t = (abs - 2) / 0.4;
      return 0.06 * (1 - t);
    }
    return 0;
  });

  const filter = useTransform(smoothProgress, (p) => {
    const abs = Math.abs(index - p);
    const saturate = Math.max(0.6, 1 - abs * 0.28);
    return `saturate(${saturate.toFixed(2)})`;
  });

  const zIndex = useTransform(smoothProgress, (p) => {
    const abs = Math.abs(index - p);
    return Math.round(40 - abs * 10);
  });

  const isVisible = Math.abs(index - activeIndex) <= 2;

  return (
    <motion.div
      style={{
        x,
        scale,
        rotateY,
        opacity,
        filter,
        zIndex,
        transformStyle: 'preserve-3d',
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      onClick={() => {
        if (!isCenter) {
          onFocusIndex(index);
        } else if (onSelectAlbum) {
          onSelectAlbum(album.id);
        }
      }}
      role="button"
      tabIndex={isVisible ? 0 : -1}
      aria-label={isCenter ? `Scroll to ${album.title}` : `Focus ${album.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isCenter) {
            onFocusIndex(index);
          } else if (onSelectAlbum) {
            onSelectAlbum(album.id);
          }
        }
      }}
      className={`absolute w-[84vw] sm:w-[70vw] md:w-[62vw] lg:w-[54vw] max-w-[820px] aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#042F61] shadow-[0_24px_60px_-15px_rgba(4,47,97,0.32)] cursor-pointer will-change-transform ${
        isCenter ? 'ring-1 ring-[#042F61]/15' : 'ring-1 ring-[#042F61]/5'
      }`}
    >
      {!isFailed ? (
        <img
          src={album.image}
          alt={album.title}
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => onImageError(album.id)}
          className={`w-full h-full object-cover ${album.imagePosition || 'object-center'}`}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#021e3d] via-[#042F61] to-[#064082] flex items-center justify-center p-8">
          <span className="text-xl sm:text-2xl font-bold text-white/80 text-center">
            {album.title}
          </span>
        </div>
      )}

      {/* Subtle cinematic gradient scrim */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-[#02152B]/85 via-[#02152B]/15 to-transparent transition-opacity duration-300 ${
          isCenter ? 'opacity-100' : 'opacity-80'
        }`}
      />

      {/* Active frame title & direct View Photos button */}
      <div
        className={`absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 transition-opacity duration-300 ${
          isCenter ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="min-w-0">
          <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#FFB800] tabular-nums mb-1">
            {album.index}
          </span>
          <p className="text-lg sm:text-2xl font-bold text-white tracking-tight truncate">
            {album.title}
          </p>
        </div>

        <a
          href={album.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isCenter ? 0 : -1}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#FFB800] text-[#042F61] hover:bg-white text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
        >
          <span>View Photos</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </motion.div>
  );
};

export const GalleryFilmHero: React.FC<GalleryFilmHeroProps> = ({
  albums,
  onSelectAlbum,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = Boolean(useReducedMotion());

  const count = albums.length;
  const maxIndex = Math.max(1, count - 1);

  // Scroll-linked progress across the sticky hero runway
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const rawIndex = useTransform(scrollYProgress, [0, 1], [0, maxIndex]);
  const smoothProgress = useSpring(rawIndex, {
    stiffness: prefersReducedMotion ? 1000 : 210,
    damping: prefersReducedMotion ? 100 : 30,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const rounded = Math.max(0, Math.min(count - 1, Math.round(latest)));
    setActiveIndex((prev) => (prev === rounded ? prev : rounded));
  });

  // Scroll cleanly to the exact runway stop for any index (keeps scroll + nav buttons in sync)
  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(count - 1, targetIndex));
      const el = sectionRef.current;
      if (!el || typeof window === 'undefined') {
        setActiveIndex(clamped);
        return;
      }

      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrollableDistance = el.offsetHeight - window.innerHeight;

      if (scrollableDistance > 20) {
        const targetY = sectionTop + (clamped / maxIndex) * scrollableDistance;
        window.scrollTo({
          top: targetY,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      } else {
        setActiveIndex(clamped);
      }
    },
    [count, maxIndex, prefersReducedMotion]
  );

  const stepPrev = useCallback(() => {
    const nextIdx = activeIndex === 0 ? count - 1 : activeIndex - 1;
    scrollToIndex(nextIdx);
  }, [activeIndex, count, scrollToIndex]);

  const stepNext = useCallback(() => {
    const nextIdx = activeIndex === count - 1 ? 0 : activeIndex + 1;
    scrollToIndex(nextIdx);
  }, [activeIndex, count, scrollToIndex]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      if (activeIndex < count - 1) scrollToIndex(activeIndex + 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      if (activeIndex > 0) scrollToIndex(activeIndex - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    }
  };

  const handleImageError = useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Photo Gallery Film Reel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative overflow-visible w-full h-[320vh] bg-[#F1F8FF] text-[#042F61] select-none outline-none focus-visible:ring-2 focus-visible:ring-[#042F61]"
    >
      {/* Sticky full-viewport film stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center py-10 sm:py-14">
        {/* Subtle brand blue ambient depth over #F1F8FF */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(4,47,97,0.09)_0%,rgba(4,47,97,0.03)_48%,rgba(241,248,255,0)_100%)]"
        />

        <div className="relative z-10 w-full">
          {/* Minimal Title & Fallback Nav Buttons */}
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 mb-6 sm:mb-8 flex items-end justify-between gap-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              <ShimmeringText
                text="Gallery"
                duration={1.5}
                color="rgba(4, 47, 97, 0.45)"
                shimmeringColor="#042F61"
              />
            </h1>

            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-semibold text-[#042F61]/65 tabular-nums tracking-wider">
                {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={stepPrev}
                  aria-label="Previous gallery item"
                  className="w-10 h-10 rounded-full border border-[#042F61]/20 bg-white/90 hover:bg-[#FFB800] hover:border-[#FFB800] text-[#042F61] hover:text-[#042F61] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#042F61]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  aria-label="Next gallery item"
                  className="w-10 h-10 rounded-full border border-[#042F61]/20 bg-white/90 hover:bg-[#FFB800] hover:border-[#FFB800] text-[#042F61] hover:text-[#042F61] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#042F61]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Widescreen 3D Scroll-Driven Film Coverflow Stage */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="relative w-full h-[250px] sm:h-[360px] md:h-[430px] lg:h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing"
            style={{ perspective: 1300 }}
          >
            {/* Subtle top & bottom film-strip guide hairlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#042F61]/15 to-transparent z-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#042F61]/15 to-transparent z-30"
            />

            {/* Soft left & right edge vignettes to blend back cards seamlessly into #F1F8FF */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 lg:w-44 bg-gradient-to-r from-[#F1F8FF] via-[#F1F8FF]/80 to-transparent z-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 lg:w-44 bg-gradient-to-l from-[#F1F8FF] via-[#F1F8FF]/80 to-transparent z-30"
            />

            {albums.map((album, idx) => (
              <FilmSlide
                key={album.id}
                album={album}
                index={idx}
                activeIndex={activeIndex}
                smoothProgress={smoothProgress}
                prefersReducedMotion={prefersReducedMotion}
                isFailed={Boolean(failedImages[album.id])}
                onImageError={handleImageError}
                onFocusIndex={scrollToIndex}
                onSelectAlbum={onSelectAlbum}
              />
            ))}
          </motion.div>

          {/* Minimal Film Scrub Track (clickable fallback) */}
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 mt-6 sm:mt-8 flex items-center justify-center gap-2">
            {albums.map((album, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Show ${album.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#042F61] ${
                    isActive
                      ? 'w-10 bg-[#042F61]'
                      : 'w-2.5 bg-[#042F61]/25 hover:bg-[#042F61]/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryFilmHero;
