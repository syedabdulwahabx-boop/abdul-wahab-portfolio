import { useEffect, useRef, useState } from "react";
import videoAsset from "@/assets/videos/abdul-wahab-portfolio-intro-white.mp4.asset.json";
import posterAsset from "@/assets/videos/abdul-wahab-portfolio-intro-white-poster.jpg.asset.json";

/** Silent looping intro film. It loads and plays only while on screen; visitors who prefer less motion get play controls instead. */
export function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setManual(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => setManual(true));
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={videoAsset.url}
      poster={posterAsset.url}
      muted
      loop
      playsInline
      preload="none"
      controls={manual}
      width={1920}
      height={1080}
      aria-label="Animated introduction to Abdul Wahab, student and web developer"
      className="block aspect-video h-auto w-full object-cover"
    />
  );
}
