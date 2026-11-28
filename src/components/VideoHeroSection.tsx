import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, HERO_VIDEO } from '../data/hotelData';
import {
  computeHeroOverlayState,
  computeVideoTimeFromProgress,
  HeroOverlayState,
} from '../utils/scrollVideo';

gsap.registerPlugin(ScrollTrigger);

export const VideoHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [overlay, setOverlay] = useState<HeroOverlayState>(() =>
    computeHeroOverlayState(0)
  );

  // Refs for smooth rAF-coalesced seeking without stuttering the video decoder
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const durationRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!video || !section || !pinEl) return;

    // Guarantee video never autoplays independently of scroll
    video.pause();
    video.currentTime = 0;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const syncVideoFrame = () => {
      rafIdRef.current = null;
      const vid = videoRef.current;
      if (!vid || vid.readyState < 1 || !Number.isFinite(vid.duration) || vid.duration <= 0) {
        return;
      }

      const desired = targetTimeRef.current;
      const diff = Math.abs(vid.currentTime - desired);

      if (diff > 0.015) {
        if (!isSeekingRef.current) {
          isSeekingRef.current = true;
          try {
            vid.currentTime = desired;
          } catch {
            isSeekingRef.current = false;
          }
        } else {
          // Wait for seeked event, which will re-trigger if target moved
          rafIdRef.current = window.requestAnimationFrame(syncVideoFrame);
        }
      }
    };

    const scheduleSeek = (nextTime: number) => {
      targetTimeRef.current = nextTime;
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(syncVideoFrame);
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
    };

    const handleCanPlay = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
      setVideoReady(true);
      scheduleSeek(targetTimeRef.current);
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      const diff = Math.abs(video.currentTime - targetTimeRef.current);
      if (diff > 0.025 && rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(syncVideoFrame);
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleCanPlay);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('seeked', handleSeeked);

    // If cached in memory already
    if (video.readyState >= 2) {
      handleCanPlay();
    } else {
      video.load();
    }

    let ctx: gsap.Context | null = null;

    if (!prefersReducedMotion) {
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          pin: pinEl,
          start: 'top top',
          end: () => (window.innerWidth >= 768 ? '+=2800' : '+=1700'),
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setProgress(p);
            setOverlay(computeHeroOverlayState(p));

            const dur =
              durationRef.current ||
              (Number.isFinite(video.duration) && video.duration > 0
                ? video.duration
                : 0);

            if (dur > 0 && video.readyState >= 1) {
              const targetTime = computeVideoTimeFromProgress(p, dur);
              scheduleSeek(targetTime);
            }
          },
        });
      }, section);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleCanPlay);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('seeked', handleSeeked);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  const progressPct = Math.round(progress * 100);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative w-full bg-[#E8E1D5]"
      aria-label="Sovanora Heritage Hotel Cinematic Arrival"
    >
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden bg-[#1D241F]"
      >
        {/* Immediate First-Frame Poster Layer — guarantees zero blank frame while video initializes */}
        <img
          src={HERO_VIDEO.poster}
          alt="Sovanora Heritage Hotel & Resort — Khmer arrival terrace overlooking central pool and lotus gardens"
          className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
          fetchPriority="high"
        />

        {/* Scroll-Controlled High-Resolution Video Layer */}
        <video
          ref={videoRef}
          poster={HERO_VIDEO.poster}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          aria-label="Sovanora Heritage Hotel architectural walkthrough"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={HERO_VIDEO.scrubSrc} type="video/mp4" />
          <source src={HERO_VIDEO.masterSrc} type="video/mp4" />
        </video>

        {/* Subtle Architectural Edge Vignette — keeps center hotel architecture completely clear */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,21,18,0.42) 0%, rgba(16,21,18,0.06) 34%, rgba(16,21,18,0.12) 68%, rgba(16,21,18,0.62) 100%)',
          }}
        />

        {/* Opening Editorial Composition (Fades out smoothly as visitor scrolls into the architecture) */}
        <div
          className="absolute inset-0 z-10 flex flex-col justify-end px-6 md:px-12 pb-14 md:pb-16 transition-opacity duration-150"
          style={{
            opacity: overlay.openingOpacity,
            pointerEvents: overlay.openingOpacity > 0.15 ? 'auto' : 'none',
          }}
        >
          <div className="max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#F4F0E8]/90 mb-4 font-medium">
                {BRAND_INFO.shortName} · Battambang, Cambodia
              </p>

              <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] text-[#FAF8F4] font-normal tracking-[-0.015em] text-balance drop-shadow-[0_2px_24px_rgba(16,21,18,0.35)]">
                Escape the Ordinary.
                <br />
                Discover Sovanora.
              </h1>

              <p className="mt-5 text-sm sm:text-base md:text-lg text-[#F4F0E8]/90 font-light max-w-lg leading-relaxed">
                A private sanctuary where Cambodian heritage meets contemporary luxury.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:pb-1">
              <a
                href="#explore-3d"
                className="group inline-flex items-center gap-2.5 bg-[#FAF8F4] text-[#101512] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#B69A69] hover:text-white transition-colors duration-300"
              >
                <span>Explore the Hotel</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#reservation"
                className="inline-flex items-center gap-2.5 border border-[#FAF8F4]/70 bg-[#101512]/25 text-[#FAF8F4] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#FAF8F4] hover:text-[#101512] transition-colors duration-300"
              >
                Reserve Your Stay
              </a>
            </div>
          </div>
        </div>

        {/* Mid-Scroll Whisper Overlay — Minimal & non-obstructive */}
        <div
          className="absolute bottom-14 left-6 md:left-12 z-10 max-w-md pointer-events-none transition-opacity duration-200"
          style={{ opacity: overlay.midCaptionOpacity }}
          aria-hidden={overlay.midCaptionOpacity < 0.1}
        >
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#D8CCB7] mb-2">
            01 · Architectural Symmetry
          </p>
          <p className="font-serif-editorial text-2xl md:text-3xl text-[#FAF8F4] leading-snug drop-shadow-[0_2px_16px_rgba(16,21,18,0.45)]">
            Limewashed colonnades, carved teakwood, and quiet water shaped for stillness.
          </p>
        </div>

        {/* Closing Scroll Overlay — Gentle bridge to the 3D Estate below */}
        <div
          className="absolute bottom-14 left-6 md:left-12 right-6 md:right-12 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none transition-opacity duration-200"
          style={{ opacity: overlay.closingCaptionOpacity }}
          aria-hidden={overlay.closingCaptionOpacity < 0.1}
        >
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#D8CCB7] mb-2">
              02 · The Sanctuary Awaits
            </p>
            <p className="font-serif-editorial text-2xl md:text-4xl text-[#FAF8F4] leading-tight drop-shadow-[0_2px_16px_rgba(16,21,18,0.45)]">
              {BRAND_INFO.tagline}
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#FAF8F4]/85">
            Continue to Sanctuary Grounds
          </p>
        </div>

        {/* Subtle Bottom Scroll Cue & Hairline Film Progress */}
        <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#FAF8F4]/75">
            <div className="flex items-center gap-2.5">
              <ArrowDown className="w-3 h-3 text-[#D8CCB7]" />
              <span>Scroll to glide through Sovanora</span>
            </div>
            <span className="font-mono-tabular text-[#FAF8F4]/85">
              {String(progressPct).padStart(2, '0')}%
            </span>
          </div>
          <div className="h-[2px] w-full bg-[#FAF8F4]/18">
            <div
              className="h-full bg-[#D8CCB7] transition-[width] duration-75"
              style={{ width: `${Math.max(2, progressPct)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
