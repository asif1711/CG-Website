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
              color="#FFFFFF"
              shimmeringColor="#FFB800"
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
              className="tabular-nums text-white"
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            />
          );
        }

        return <React.Fragment key={`${part}-${idx}`}>{part}</React.Fragment>;
      })}
    </>
  );
};

interface GalleryAlbumSectionProps {
  album: GalleryAlbum;
}

const GalleryAlbumSection: React.FC<GalleryAlbumSectionProps> = ({ album }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      id={`gallery-album-${album.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full min-h-[480px] sm:min-h-[580px] lg:min-h-[660px] xl:min-h-[720px] flex items-end overflow-hidden bg-[#042F61] border-t border-white/10"
    >
      {/* Full-Width Background Photograph */}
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

      {/* Subtle Brand Navy Theme Overlays for Clean Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#021e3d]/85 via-[#042F61]/55 to-[#042F61]/20 transition-opacity duration-500 group-hover:opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#02152B]/80 via-transparent to-[#02152B]/15"
      />

      {/* Minimalist Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <span className="block text-xs font-semibold tracking-[0.22em] text-[#FFB800] tabular-nums mb-2">
            {album.index}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
            <AlbumTitle title={album.title} />
          </h2>
        </div>

        <a
          href={album.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFB800] text-[#042F61] hover:bg-white hover:text-[#042F61] font-bold text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 shadow-lg shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FFB800] self-start sm:self-end"
        >
          <span>View Photos</span>
          <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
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
      className="w-full bg-[#02152B] font-sans antialiased text-white selection:bg-[#FFB800] selection:text-[#042F61]"
    >
      {/* Film Coverflow Hero */}
      <GalleryFilmHero
        albums={GALLERY_ALBUMS}
        onSelectAlbum={handleSelectAlbum}
      />

      {/* Full-Width Photo Album Sections */}
      <div className="w-full flex flex-col">
        {GALLERY_ALBUMS.map((album) => (
          <GalleryAlbumSection key={album.id} album={album} />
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
