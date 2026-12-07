import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_ALBUMS, GalleryAlbum } from './galleryData';
import { GalleryFilmHero } from './GalleryFilmHero';
import { ShimmeringText } from './ShimmeringText';
import { RollingText } from './RollingText';

const TITLE_TOKEN_REGEX = /(Annual Lunch|AVEC|CG|Grand Opening|\b20\d{2}\b)/g;
const SHIMMER_KEYWORDS = new Set(['Annual Lunch', 'AVEC', 'CG', 'Grand Opening']);
const YEAR_REGEX = /^20\d{2}$/;

const AlbumTitle: React.FC<{ title: string }> = ({ title }) => {
  const parts = title.split(TITLE_TOKEN_REGEX).filter(Boolean);

  return (
    <>
      {parts.map((part, idx) => {
        if (SHIMMER_KEYWORDS.has(part)) {
          const duration = Math.max(0.95, Math.min(1.6, part.length * 0.14));
          return (
            <ShimmeringText
              key={`${part}-${idx}`}
              text={part}
              duration={duration}
              color="#042F61"
              shimmeringColor="#D49400"
              transition={{ repeatDelay: 1.4 }}
            />
          );
        }

        if (YEAR_REGEX.test(part)) {
          return (
            <RollingText
              key={`${part}-${idx}`}
              text={part}
              inView
              inViewOnce={false}
              inViewMargin="-40px"
              className="tabular-nums text-[#042F61]"
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            />
          );
        }

        return <React.Fragment key={`${part}-${idx}`}>{part}</React.Fragment>;
      })}
    </>
  );
};

/* Smooth concave quarter-circle SVG corner fillets that connect carved notches cleanly to the photo edges */
const ConcaveCorner: React.FC<{
  corner: 'tr' | 'tl' | 'bl' | 'br';
  className: string;
}> = ({ corner, className }) => {
  const paths: Record<'tr' | 'tl' | 'bl' | 'br', string> = {
    tr: 'M0 0 H28 V28 A28 28 0 0 0 0 0 Z',
    tl: 'M0 28 V0 H28 A28 28 0 0 0 0 28 Z',
    bl: 'M0 0 V28 H28 A28 28 0 0 1 0 0 Z',
    br: 'M28 0 V28 H0 A28 28 0 0 0 28 0 Z',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`pointer-events-none w-[28px] h-[28px] ${className}`}
      fill="#FFFFFF"
    >
      <path d={paths[corner]} />
    </svg>
  );
};

interface GalleryAlbumSectionProps {
  album: GalleryAlbum;
  index: number;
}

const GalleryAlbumSection: React.FC<GalleryAlbumSectionProps> = ({
  album,
  index,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Alternate notch orientation down the gallery while preserving the signature asymmetrical silhouette
  const isMirrored = index % 2 === 1;

  return (
    <motion.article
      id={`gallery-album-${album.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12"
    >
      {/* Crisp White Rounded Editorial Card Frame */}
      <div className="group relative w-full rounded-[28px] sm:rounded-[34px] bg-white p-3 sm:p-5 lg:p-6 shadow-[0_24px_60px_-24px_rgba(4,47,97,0.16)] ring-1 ring-[#042F61]/8">
        {/* Tall Photographic Canvas with Carved Organic Corner Notches */}
        <div className="relative w-full min-h-[460px] sm:min-h-[560px] lg:min-h-[640px] xl:min-h-[680px] rounded-[20px] sm:rounded-[26px] overflow-hidden bg-white">
          {!imageFailed ? (
            <img
              src={album.image}
              alt={album.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover ${
                album.imagePosition || 'object-center'
              } transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform`}
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#021e3d] via-[#042F61] to-[#064082]"
            />
          )}

          {/* Whisper-subtle brand tint so photography stays vivid and natural */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#042F61]/8 via-transparent to-[#042F61]/18"
          />

          {/* Top Carved Notch — Album Index & Animated Title */}
          <div
            className={`absolute -top-[1px] z-10 bg-white max-w-[88%] sm:max-w-[58%] lg:max-w-[48%] ${
              isMirrored
                ? '-left-[1px] rounded-br-[24px] sm:rounded-br-[30px] pr-6 pb-5 pt-2 pl-2 sm:pr-10 sm:pb-7 sm:pt-3 sm:pl-3'
                : '-right-[1px] rounded-bl-[24px] sm:rounded-bl-[30px] pl-6 pb-5 pt-2 pr-2 sm:pl-10 sm:pb-7 sm:pt-3 sm:pr-3'
            }`}
          >
            {/* Seamless Concave Corner Fillets */}
            {isMirrored ? (
              <>
                <ConcaveCorner
                  corner="tl"
                  className="absolute top-0 -right-[27px]"
                />
                <ConcaveCorner
                  corner="tl"
                  className="absolute -bottom-[27px] left-0"
                />
              </>
            ) : (
              <>
                <ConcaveCorner
                  corner="tr"
                  className="absolute top-0 -left-[27px]"
                />
                <ConcaveCorner
                  corner="tr"
                  className="absolute -bottom-[27px] right-0"
                />
              </>
            )}

            <span className="block text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#042F61]/55 tabular-nums mb-1.5 sm:mb-2">
              {album.index}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#042F61] tracking-tight leading-[1.15] text-balance">
              <AlbumTitle title={album.title} />
            </h2>
          </div>

          {/* Bottom Opposite Carved Notch — Clean View Photos CTA */}
          <div
            className={`absolute -bottom-[1px] z-10 bg-white ${
              isMirrored
                ? '-right-[1px] rounded-tl-[24px] sm:rounded-tl-[30px] pt-4 pl-5 pb-1.5 pr-1.5 sm:pt-5 sm:pl-7 sm:pb-2 sm:pr-2'
                : '-left-[1px] rounded-tr-[24px] sm:rounded-tr-[30px] pt-4 pr-5 pb-1.5 pl-1.5 sm:pt-5 sm:pr-7 sm:pb-2 sm:pl-2'
            }`}
          >
            {/* Seamless Concave Corner Fillets */}
            {isMirrored ? (
              <>
                <ConcaveCorner
                  corner="br"
                  className="absolute -top-[27px] right-0"
                />
                <ConcaveCorner
                  corner="br"
                  className="absolute bottom-0 -left-[27px]"
                />
              </>
            ) : (
              <>
                <ConcaveCorner
                  corner="bl"
                  className="absolute -top-[27px] left-0"
                />
                <ConcaveCorner
                  corner="bl"
                  className="absolute bottom-0 -right-[27px]"
                />
              </>
            )}

            <a
              href={album.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-[#FFB800] text-[#042F61] hover:bg-[#042F61] hover:text-white font-bold text-xs sm:text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#042F61]"
            >
              <span>View Photos</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export interface GalleryPageProps {
  hasExternalRootId?: boolean;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  hasExternalRootId = false,
}) => {
  const handleSelectAlbum = (albumId: string) => {
    const target = document.getElementById(`gallery-album-${albumId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const innerContent = (
    <div
      id="cg-gallery-body"
      className="w-full bg-[#F1F8FF] font-sans antialiased text-[#042F61] selection:bg-[#FFB800] selection:text-[#042F61]"
    >
      {/* Film Coverflow Hero — Pure #F1F8FF at Top */}
      <GalleryFilmHero
        albums={GALLERY_ALBUMS}
        onSelectAlbum={handleSelectAlbum}
      />

      {/* Editorial Notched Album Sections — Pure #F1F8FF at Top & Bottom, Subtle Theme Blend in Between */}
      <div className="w-full flex flex-col gap-10 sm:gap-14 lg:gap-16 pt-8 sm:pt-12 pb-16 sm:pb-24 bg-[linear-gradient(180deg,#F1F8FF_0%,#E3F0FE_16%,#CFE3FA_45%,#C5DDF7_60%,#DFEEFD_84%,#F1F8FF_95%,#F1F8FF_100%)]">
        {GALLERY_ALBUMS.map((album, idx) => (
          <GalleryAlbumSection key={album.id} album={album} index={idx} />
        ))}
      </div>
    </div>
  );

  if (hasExternalRootId) {
    return innerContent;
  }

  return (
    <div id="cg-gallery-root" className="cg-gallery-app">
      {innerContent}
    </div>
  );
};

export default GalleryPage;
