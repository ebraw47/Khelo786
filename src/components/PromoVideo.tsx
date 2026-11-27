'use client';

import { useEffect, useRef, useState } from 'react';

export default function PromoVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-12 md:py-16 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          Watch Khelo786 in Action
        </h2>
        <p className="text-gray-300 text-center mb-8 max-w-xl mx-auto">
          See the lobby, bonuses, and wallet flow before you download.
        </p>
        <div className="flex justify-center" ref={ref}>
          <div className="inline-block rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.45)] min-h-[200px]">
            {shouldLoad ? (
              <video
                className="block max-w-full h-auto max-h-[70vh] w-auto mx-auto object-contain"
                controls
                playsInline
                preload="metadata"
                poster="/khelo786-video-poster.jpg"
              >
                <source src="/khelo786-promo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <button
                type="button"
                onClick={() => setShouldLoad(true)}
                className="relative w-[280px] md:w-[360px] aspect-[9/16] max-h-[70vh] flex items-center justify-center overflow-hidden"
                aria-label="Load and play Khelo786 promo video"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/khelo786-video-poster.jpg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                  width={640}
                  height={640}
                />
                <span className="relative z-10 px-4 py-2 rounded-full bg-accent text-primary font-bold text-sm">
                  ▶ Play video
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
