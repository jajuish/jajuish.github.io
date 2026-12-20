import { useEffect, useRef, useState } from "react";
import { Icon } from "../icons";

export function HeroSection() {
    const heroVideo = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    const [videoFailed, setVideoFailed] = useState(false);

    useEffect(() => {
        const video = heroVideo.current;
        if (!video) return;

        const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => {
            if (preference.matches) video.pause();
            else void video.play().catch(() => {});
        };

        sync();
        preference.addEventListener("change", sync);
        return () => preference.removeEventListener("change", sync);
    }, []);

    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-[max(520px,calc(100svh-78px))] items-center bg-[#263c24] text-[#fffdf6]"
        >
            <div className="absolute inset-0 -z-20 overflow-hidden">
                {videoFailed ? (
                    <img
                        src="/images/rice-fields.png"
                        alt=""
                        onError={(event) => {
                            event.currentTarget.hidden = true;
                        }}
                        className="h-full w-full object-cover object-[65%_50%]"
                    />
                ) : (
                    <video
                        ref={heroVideo}
                        aria-hidden="true"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster="/images/rice-fields.png"
                        src="/videos/rice-fields-loop.mp4?v=stable"
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onError={() => setVideoFailed(true)}
                        className="h-full w-full object-cover object-center"
                    />
                )}
            </div>
            <div className="absolute inset-0 -z-10 bg-[#101e11]/70 sm:bg-[linear-gradient(90deg,rgba(12,24,13,.89)_0%,rgba(15,28,15,.68)_47%,rgba(14,26,15,.1)_100%)] sm:bg-transparent" />
            <div data-reveal-children className="wrap pt-16 pb-28 sm:py-24">
                <div className="mb-5 flex items-center gap-3 text-ochre">
                    <span className="w-8 border-t border-current" />
                    <p className="eyebrow">Authentic Indian food · Private label</p>
                </div>
                <h1
                    id="hero-title"
                    className="font-display text-[clamp(2.9rem,5.65vw,5.25rem)] leading-[1.03] font-medium tracking-[-.038em]"
                >
                    Made in India.
                    <br />
                    <em className="font-normal text-[#f2ce8d]">Made for the world.</em>
                </h1>
                <p className="mt-6 max-w-[545px] text-base leading-[1.65] text-[#fffaf0] sm:text-lg">
                    Traceable, clean-label Indian food for global retailers, distributors and
                    foodservice partners. Available frozen or shelf-stable, under your brand.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                    <a
                        href="#products"
                        className="button bg-ochre text-[#252719] hover:bg-[#f1cb88]"
                    >
                        Explore Our Products <Icon name="arrow" />
                    </a>
                    <a
                        href="#story"
                        className="button border border-[#ede3cb] bg-[#192b19]/40 text-white hover:bg-[#192b19]"
                    >
                        Our Story
                    </a>
                </div>
            </div>
            {!videoFailed && (
                <button
                    type="button"
                    aria-label={playing ? "Pause background video" : "Play background video"}
                    onClick={() => {
                        const video = heroVideo.current;
                        if (!video) return;
                        if (video.paused) void video.play().catch(() => {});
                        else video.pause();
                    }}
                    className="absolute right-6 bottom-9 grid size-11 place-items-center rounded-full border border-paper bg-[#152217] text-paper hover:bg-forest focus-visible:outline-ochre sm:right-10"
                >
                    <Icon name={playing ? "pause" : "play"} />
                </button>
            )}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-10 bg-linear-to-b from-transparent to-[#661917]"
            />
        </section>
    );
}
