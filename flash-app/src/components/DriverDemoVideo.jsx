import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './DriverDemoVideo.css';

const VIDEO_SRC = '/media/flash-driver-demo.mp4';
const POSTER_SRC = '/media/flash-driver-demo-poster.jpg';

/**
 * Drivers section visual: a floating phone playing a real screen recording of
 * the Flash Driver app (going online, earnings), which turns to show its back
 * and comes round again. Silent, looping, inline on iPhone. It only plays
 * while it is on screen, and stays on the still poster frame for visitors who
 * ask their device for reduced motion. Same playback rules as AppDemoVideo.
 */
export default function DriverDemoVideo() {
  const videoRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    // React does not always write the `muted` attribute to the DOM, and iOS
    // Safari only autoplays videos it can see are muted, so set it directly.
    video.muted = true;
    video.defaultMuted = true;

    if (reducedMotion) {
      video.pause();
      return undefined;
    }

    const tryPlay = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <figure className="driver-demo">
      <video
        ref={videoRef}
        className="driver-demo__video"
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        width="1080"
        height="1350"
        muted
        loop
        playsInline
        preload={reducedMotion ? 'none' : 'metadata'}
        disablePictureInPicture
        aria-label="The Flash Driver app on a phone: going online to take orders and checking earnings"
      />
    </figure>
  );
}
