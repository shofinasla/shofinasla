import React, { useState } from 'react';
import { Youtube, Play, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { YouTubeVideo } from '../types';

interface YouTubeVideoCardProps {
  videos: YouTubeVideo[];
  channelUrl: string;
}

export const YouTubeVideoCard: React.FC<YouTubeVideoCardProps> = ({ videos, channelUrl }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbQuality, setThumbQuality] = useState<'maxres' | 'hq' | 'fallback'>('maxres');

  if (!videos || videos.length === 0) {
    return null;
  }

  const activeVideo = videos[activeIndex];
  const hasMultiple = videos.length > 1;

  const thumbnailSrc =
    thumbQuality === 'maxres'
      ? `https://i.ytimg.com/vi/${activeVideo.id}/maxresdefault.jpg`
      : `https://i.ytimg.com/vi/${activeVideo.id}/hqdefault.jpg`;

  const handleThumbError = () => {
    if (thumbQuality === 'maxres') {
      setThumbQuality('hq');
    } else {
      setThumbQuality('fallback');
    }
  };

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
    setThumbQuality('maxres');
  };

  const handlePrev = () => {
    handleSelectVideo((activeIndex - 1 + videos.length) % videos.length);
  };

  const handleNext = () => {
    handleSelectVideo((activeIndex + 1) % videos.length);
  };

  return (
    <div className="w-full rounded-2xl bg-[#0e1424] border border-slate-800/80 p-4 space-y-3.5 shadow-sm">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 text-red-400">
            <Youtube className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="font-semibold text-sm sm:text-[15px] text-white block">
              YouTube
            </span>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              Tutorial dan pembahasan seputar web, teknologi dan digital.
            </p>
          </div>
        </div>

        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center gap-1 px-2.5 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          aria-label="Kunjungi Channel YouTube @shofi_nasla"
        >
          <span>Channel</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400" />
        </a>
      </div>

      {/* Featured Video Player / Thumbnail */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#070b14] border border-slate-800/80">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
            title={activeVideo.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Putar video ${activeVideo.title}`}
            className="w-full h-full relative group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {thumbQuality !== 'fallback' ? (
              <img
                src={thumbnailSrc}
                alt={activeVideo.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={handleThumbError}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0e1526] to-[#070b14]">
                <Youtube className="w-10 h-10 text-red-400 mb-2" />
                <span className="text-xs font-medium text-slate-200 line-clamp-2 max-w-xs">
                  {activeVideo.title}
                </span>
              </div>
            )}

            {/* Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            {/* Centered Play Trigger */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-red-600/95 group-hover:bg-red-500 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </span>
            </div>

            {/* Bottom Metadata Overlay (Unboxed Text) */}
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-2 text-[11px] text-slate-200/95 tabular-nums">
              <span className="font-medium">{activeVideo.category}</span>
              {activeVideo.publishedAt && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-slate-300">{activeVideo.publishedAt}</span>
                </>
              )}
            </div>
          </button>
        )}
      </div>

      {/* Video Title & Description */}
      <div className="space-y-1">
        <h3 className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {activeVideo.title}
        </h3>
        {activeVideo.description && (
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
            {activeVideo.description}
          </p>
        )}
      </div>

      {/* Multi-video Thumbnail Strip Selector */}
      {hasMultiple && (
        <div className="flex items-start gap-2.5 overflow-x-auto pb-1 pt-0.5">
          {videos.map((video, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(index)}
                aria-label={`Pilih video ${video.title}`}
                className={`w-32 sm:w-36 shrink-0 text-left rounded-xl p-1.5 transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isSelected
                    ? 'bg-red-500/10 border-red-500/50 text-white'
                    : 'bg-[#090d16] border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-[#070b14]">
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {!isSelected && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Play className="w-4 h-4 text-white/90 fill-white/90" />
                    </div>
                  )}
                </div>
                <p className="text-[11px] font-medium truncate mt-1.5 px-0.5">
                  {video.title}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Footer Actions */}
      <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between gap-3">
        {hasMultiple ? (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Video sebelumnya"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#090d16] hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs text-slate-400 tabular-nums">
              {activeIndex + 1} / {videos.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Video berikutnya"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#090d16] hover:bg-slate-800/80 border border-slate-800/80 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <a
            href={`${channelUrl.replace(/\/$/, '')}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center text-xs text-slate-400 hover:text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            Video lainnya di @shofi_nasla
          </a>
        )}

        <a
          href={activeVideo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Tonton di YouTube</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
