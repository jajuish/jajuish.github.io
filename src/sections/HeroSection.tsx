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
        <section aria-labelledby="hero-title" className="hero">
            <div className="hero__media">
                {videoFailed ? (
                    <img
                        src="/images/rice-fields.png"
                        alt=""
                        onError={(event) => {
                            event.currentTarget.hidden = true;
                        }}
                        className="hero__fallback-image"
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
                        className="hero__video"
                    />
                )}
            </div>
            <div className="hero__overlay" />
            <div data-reveal-children className="container hero__content">
                <div className="hero__eyebrow-row">
                    <span className="hero__eyebrow-rule" />
                    <p className="eyebrow">Authentic Indian food · Private label</p>
                </div>
                <h1 id="hero-title" className="hero__title">
                    Made in India.
                    <br />
                    <em className="hero__title-accent">Made for the world.</em>
                </h1>
                <p className="hero__description">
                    Traceable, clean-label Indian food for global retailers, distributors and
                    foodservice partners. Available frozen or shelf-stable, under your brand.
                </p>
                <div className="hero__actions">
                    <a href="#products" className="button button--ochre">
                        Explore Our Products <Icon name="arrow" />
                    </a>
                    <a href="#story" className="button button--hero-outline">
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
                    className="hero__video-toggle"
                >
                    <Icon name={playing ? "pause" : "play"} />
                </button>
            )}
            <div aria-hidden="true" className="hero__bottom-fade" />
        </section>
    );
}
