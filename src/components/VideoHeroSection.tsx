import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { ACCOMMODATIONS, HERO_VIDEO } from '../data/hotelData';
import { QuickBookBar } from './QuickBookBar';
import { Reveal, SplitText } from './Reveal';
import { HeroLoader } from './HeroLoader';
import { loadVideoWithProgress } from '../utils/loadVideo';
import { setScrollLocked } from '../utils/motion';
import {
  computeHeroOverlayState,
  computeVideoTimeFromProgress,
  HeroOverlayState,
  pickHeroRendition,
} from '../utils/scrollVideo';

gsap.registerPlugin(ScrollTrigger);

/** Longest the intro loader waits for the film before opening the site anyway. */
const MAX_LOADER_MS = 6000;

export const VideoHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [videoReady, setVideoReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [gaveUpWaiting, setGaveUpWaiting] = useState(false);
  // The intro loader covers the page until the film is ready; the headline animates as it lifts.
  const [loaderMounted, setLoaderMounted] = useState(!reducedMotion);
  const [introStarted, setIntroStarted] = useState(reducedMotion);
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

    // Load only the film size this screen needs, with real download progress for
    // the intro loader. Visitors who prefer reduced motion never scrub the film,
    // so they just keep the poster and skip the download.
    const download = new AbortController();
    let objectUrl: string | null = null;
    let waitTimer = 0;
    if (!prefersReducedMotion) {
      const conn = (
        navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
      ).connection;
      const rendition = pickHeroRendition({
        width: window.innerWidth,
        height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
        saveData: conn?.saveData,
        effectiveType: conn?.effectiveType,
      });
      const url = HERO_VIDEO.sources[rendition];
      setScrollLocked(true);
      waitTimer = window.setTimeout(() => setGaveUpWaiting(true), MAX_LOADER_MS);
      let lastPct = -1;
      const report = (fraction: number) => {
        const pct = Math.floor(fraction * 100);
        if (pct !== lastPct) {
          lastPct = pct;
          setLoadProgress(fraction);
        }
      };
      loadVideoWithProgress(url, HERO_VIDEO.bytes[rendition], report, download.signal)
        .then((blobUrl) => {
          objectUrl = blobUrl;
          video.src = blobUrl;
        })
        .catch(() => {
          // Streaming download failed: let the browser fetch the file itself.
          if (!download.signal.aborted) video.src = url;
        });
    }

    let ctx: gsap.Context | null = null;

    if (!prefersReducedMotion) {
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          pin: pinEl,
          start: 'top top',
          end: () => (window.innerWidth >= 768 ? '+=1500' : '+=900'),
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // The pin adds scroll space above every other section, so measure it first.
          refreshPriority: 1,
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

    // Reveals lower down were measured before the pin existed; re-measure them now.
    ScrollTrigger.refresh();

    return () => {
      download.abort();
      window.clearTimeout(waitTimer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setScrollLocked(false);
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

  const handleLoaderExitStart = useCallback(() => {
    setIntroStarted(true);
    setScrollLocked(false);
  }, []);
  const handleLoaderExited = useCallback(() => {
    setLoaderMounted(false);
    ScrollTrigger.refresh();
  }, []);

  const progressPct = Math.round(progress * 100);
  const lowestPrice = Math.min(...ACCOMMODATIONS.map((r) => r.pricePerNight));
  // Until the film can move, keep the headline and booking bar up so the hero never looks empty.
  const shownOverlay = videoReady ? overlay : computeHeroOverlayState(0);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative w-full bg-night"
      aria-label="Welcome to Sovanora"
    >
      {loaderMounted && (
        <HeroLoader
          progress={loadProgress}
          ready={videoReady}
          timedOut={gaveUpWaiting}
          onExitStart={handleLoaderExitStart}
          onExited={handleLoaderExited}
        />
      )}

      <div
        ref={pinRef}
        className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-night"
      >
        {/* Immediate First-Frame Poster Layer — guarantees zero blank frame while video initializes */}
        <img
          src={HERO_VIDEO.poster}
          srcSet={HERO_VIDEO.posterSrcSet}
          sizes={HERO_VIDEO.posterSizes}
          alt="Sovanora Heritage Hotel & Resort — Khmer arrival terrace overlooking central pool and lotus gardens"
          className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
          fetchPriority="high"
        />

        {/* Scroll-Controlled High-Resolution Video Layer */}
        <video
          ref={videoRef}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          aria-label="Sovanora Heritage Hotel architectural walkthrough"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Vignette: light at the top for the nav, deeper at the bottom for the text and booking bar */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,22,18,0.45) 0%, rgba(12,22,18,0.05) 28%, rgba(12,22,18,0.15) 55%, rgba(12,22,18,0.78) 100%)',
          }}
        />

        {/* Opening: headline + booking bar. Fades out as the visitor scrolls into the film. */}
        <div
          className="absolute inset-0 z-10 flex flex-col justify-end px-5 md:px-12 pb-12 md:pb-14"
          style={{
            opacity: shownOverlay.openingOpacity,
            pointerEvents: shownOverlay.openingOpacity > 0.15 ? 'auto' : 'none',
          }}
        >
          <div className="max-w-[1280px] w-full mx-auto">
            <SplitText
              as="h1"
              immediate
              play={introStarted}
              delay={0.2}
              text="A quiet Khmer garden hotel in Battambang"
              className="text-[2.5rem] leading-[1.08] sm:text-6xl lg:text-[4.5rem] text-paper max-w-3xl drop-shadow-[0_2px_20px_rgba(10,20,16,0.35)]"
            />
            <Reveal immediate play={introStarted} delay={0.75} stagger={0.15}>
              <p className="mt-4 text-base sm:text-lg text-paper/90 max-w-xl">
                24 rooms and villas around a pool and lotus ponds. Breakfast included, from $
                {lowestPrice} a night.
              </p>
              <div className="mt-7 md:mt-9">
                <QuickBookBar />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Middle of the film: a short caption */}
        <div
          className="absolute bottom-16 inset-x-0 px-5 md:px-12 z-10 pointer-events-none"
          style={{ opacity: shownOverlay.midCaptionOpacity }}
          aria-hidden={shownOverlay.midCaptionOpacity < 0.1}
        >
          <p className="max-w-[1280px] mx-auto font-display text-2xl md:text-3xl text-paper leading-snug drop-shadow-[0_2px_16px_rgba(10,20,16,0.5)]">
            <span className="block max-w-md">Limewashed walls, carved teak and still water.</span>
          </p>
        </div>

        {/* End of the film: the brand line */}
        <div
          className="absolute bottom-16 inset-x-0 px-5 md:px-12 z-10 pointer-events-none"
          style={{ opacity: shownOverlay.closingCaptionOpacity }}
          aria-hidden={shownOverlay.closingCaptionOpacity < 0.1}
        >
          <p className="max-w-[1280px] mx-auto font-display text-3xl md:text-5xl text-paper leading-tight drop-shadow-[0_2px_16px_rgba(10,20,16,0.5)]">
            Discover the beauty of stillness.
          </p>
        </div>

        {/* On slow connections the loader opens the site before the film is ready; show how it's going. */}
        {!reducedMotion && !videoReady && !loaderMounted && (
          <div
            role="status"
            className="absolute bottom-6 right-5 md:right-12 z-20 inline-flex items-center gap-2.5 rounded-full bg-night/65 backdrop-blur-sm px-4 py-2 text-sm text-paper"
          >
            <span
              className="w-3.5 h-3.5 rounded-full border-2 border-paper/30 border-t-silk animate-spin"
              aria-hidden="true"
            />
            Loading the film <span className="tabular-nums">{Math.round(loadProgress * 100)}%</span>
          </div>
        )}

        {/* Scroll cue + film progress */}
        <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none">
          <div
            className="max-w-[1280px] mx-auto px-5 md:px-12 pb-3 flex items-center gap-2 text-sm text-paper/80 transition-opacity"
            style={{ opacity: progress > 0.02 ? 0 : 1 }}
          >
            <ArrowDown className="w-3.5 h-3.5 animate-drift" aria-hidden="true" />
            <span>Scroll to explore</span>
          </div>
          <div className="h-[3px] w-full bg-paper/15">
            <div
              className="h-full bg-silk transition-[width] duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
