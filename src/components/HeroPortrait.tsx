import React, { useState } from 'react';
import { MessageCircle, Share, Check } from 'lucide-react';
import { ProfileData } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeroPortraitProps {
  profile: ProfileData;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({ profile }) => {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : profile.websiteUrl;
    const shareData = {
      title: `${profile.name} — Web Developer & Digital Solutions`,
      text: 'Membangun website dan solusi digital untuk bisnis profesional.',
      url: shareUrl
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unsupported, fall through to clipboard
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard permission errors
      }
    }
  };

  return (
    <section className="w-full relative pt-1 pb-2 flex flex-col items-center text-center">
      {/* Subtle Ambient Aura Behind Portrait */}
      <div
        aria-hidden="true"
        className="absolute top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Top Action Row: Share Button */}
      <div className="w-full flex items-center justify-end mb-1 relative z-20">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Bagikan halaman profil"
          className="min-w-[44px] min-h-[44px] px-3 rounded-full bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-300">Tersalin</span>
            </>
          ) : (
            <Share className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Centered Large Display Name */}
      <h1 className="text-[38px] sm:text-5xl font-extrabold tracking-tight text-white leading-[1.04] text-balance relative z-0">
        <span className="block">Ahmad</span>
        <span className="block">Shofi Nasla</span>
      </h1>

      {/* Transparent Cutout Portrait with Smooth Bottom Fade */}
      <div className="relative w-[245px] sm:w-[285px] -mt-3 sm:-mt-4 z-10 select-none pointer-events-none">
        {!imageError ? (
          <picture>
            <source srcSet="/profil-cutout.webp" type="image/webp" />
            <img
              src={profile.avatarUrl || '/profil-cutout.png'}
              alt={profile.name}
              onError={() => setImageError(true)}
              loading="eager"
              className="w-full h-auto object-contain object-top mx-auto block"
            />
          </picture>
        ) : (
          <div className="w-40 h-44 mx-auto my-6 rounded-2xl bg-[#0e1424] border border-slate-800/80 flex flex-col items-center justify-center p-4">
            <BrandLogo size="md" showText={false} />
            <span className="text-xs font-mono text-sky-400 font-semibold mt-2">
              {profile.name}
            </span>
          </div>
        )}

        {/* Smooth Bottom Fade Scrim melting torso seamlessly into #090d16 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#090d16] via-[#090d16]/80 to-transparent"
        />
      </div>

      {/* Centered Positioning Bio & Primary CTA */}
      <div className="relative z-20 -mt-5 sm:-mt-6 max-w-[340px] sm:max-w-[390px] mx-auto space-y-4 px-2">
        <div className="space-y-1.5">
          <p className="text-sm sm:text-[15px] font-semibold text-white">
            Web Developer &amp; Digital Solutions
          </p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Membangun website dan solusi digital untuk membantu bisnis tampil profesional dan berkembang di dunia online.
          </p>
        </div>

        <div className="pt-1 flex flex-col items-center gap-2">
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-[300px] min-h-[48px] py-3 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-sky-500/20 active:scale-[0.98] transition-all duration-200 border border-sky-300/30"
          >
            <MessageCircle className="w-5 h-5 fill-slate-950 text-slate-950 stroke-[1.5]" />
            <span>Konsultasi Project</span>
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="min-h-[44px] inline-flex items-center justify-center px-3 text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
};
