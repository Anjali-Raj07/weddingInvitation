import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const MEMORY_PHOTOS = [
    {
        id: "one",
        src: "/images/memories6.jpeg",
        alt: "A special memory together",
        caption: "THE LITTLE MOMENTS",
        pos: "center 25%",
    },
    {
        id: "two",
        src: "/images/memories1.jpeg",
        alt: "A beautiful memory",
        caption: "ALWAYS BETTER TOGETHER",
        pos: "center 30%",
    },
    {
        id: "three",
        src: "/images/memories8.jpeg",
        alt: "Our favourite portrait",
        caption: "AND SO THE STORY GOES",
        pos: "center 40%",
    },
];

const LOCATION_URL =
    "https://www.google.com/maps/search/?api=1&query=11.2770149%2C76.0537728";


/* BACKGROUND MUSIC */

function BackgroundMusic() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.5;

        const startMusic = async () => {
            try {
                await audio.play();
            } catch (error) {
                console.log("Autoplay blocked. Waiting for interaction.");
            }
        };

        // Try autoplay when the website opens
        startMusic();

        // Retry when the visitor first interacts with the page
        const enableMusic = () => {
            if (audio.paused) {
                startMusic();
            }

            document.removeEventListener("click", enableMusic);
            document.removeEventListener("touchstart", enableMusic);
            document.removeEventListener("keydown", enableMusic);
        };

        document.addEventListener("click", enableMusic);
        document.addEventListener("touchstart", enableMusic);
        document.addEventListener("keydown", enableMusic);

        return () => {
            document.removeEventListener("click", enableMusic);
            document.removeEventListener("touchstart", enableMusic);
            document.removeEventListener("keydown", enableMusic);
        };
    }, []);

    const toggleMusic = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                console.log(error);
            }
        } else {
            audio.pause();
        }
    };

    return (
        <>
            <audio
                ref={audioRef}
                src="/music/WhatsApp%20Audio%202026-12-02%20at%2011.31.19%20PM.mp4"
                loop
                preload="auto"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
            />

            <button
                type="button"
                className={`floating-music ${playing ? "is-playing" : ""}`}
                onClick={toggleMusic}
                aria-label={playing ? "Pause music" : "Play music"}
                title={playing ? "Pause music" : "Play music"}
            >
                {playing ? "♫" : "♪"}
            </button>
        </>
    );
}


/* MEMORIES GALLERY */

function MemoriesGallery() {
    const trackRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12 }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    const handleScroll = () => {
        const el = trackRef.current;
        if (!el) return;

        const centre = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;

        Array.from(el.children).forEach((child, i) => {
            const dist = Math.abs(
                child.offsetLeft + child.offsetWidth / 2 - centre
            );

            if (dist < bestDist) {
                bestDist = dist;
                best = i;
            }
        });

        setActive(best);
    };

    const goTo = (i) => {
        const el = trackRef.current;
        if (!el || !el.children[i]) return;

        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        el.children[i].scrollIntoView({
            behavior: reduce ? "auto" : "smooth",
            inline: "center",
            block: "nearest",
        });
    };

    return (
        <div className="memories-content">
            <div className="memories-heading">
                <p className="eyebrow">THE LITTLE THINGS WE KEEP</p>
                <h2>Our <em>Memories</em></h2>
                <div className="ornament">❧</div>
                <p className="memories-description">
                    A thousand little moments, all leading to this beautiful beginning.
                </p>
            </div>

            <div
                ref={trackRef}
                className={`mem-grid${visible ? " is-visible" : ""}`}
                onScroll={handleScroll}
            >
                {MEMORY_PHOTOS.map((photo, i) => (
                    <figure
                        key={photo.id}
                        className="mem-photo"
                        style={{ "--i": i }}
                    >
                        <div className="mem-frame">
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                style={{ objectPosition: photo.pos }}
                            />
                        </div>

                        <figcaption>{photo.caption}</figcaption>
                    </figure>
                ))}
            </div>

            <div className="mem-dots">
                {MEMORY_PHOTOS.map((photo, i) => (
                    <button
                        key={photo.id}
                        type="button"
                        className={i === active ? "on" : ""}
                        aria-label={`Show photo ${i + 1} of ${MEMORY_PHOTOS.length}`}
                        aria-current={i === active}
                        onClick={() => goTo(i)}
                    />
                ))}
            </div>

            <p className="memories-footer">
                SOME MOMENTS BECOME FOREVER <span aria-hidden="true">♡</span>
            </p>
        </div>
    );
}


/* MAIN WEDDING WEBSITE */

function App() {
    return (
        <main>

            <BackgroundMusic />

            {/* HERO SECTION */}

            <section className="hero" id="home">
                <div className="hero-image" aria-hidden="true" />

                <nav className="nav">
                    <a className="monogram" href="#home">
                        A <span>&</span> A
                    </a>

                    <div className="nav-links">
                        <a href="#details">THE CELEBRATION</a>
                        <a href="#memories">OUR MEMORIES</a>
                        <a href="#rsvp">LOCATION</a>
                    </div>
                </nav>

                <div className="hero-content">
                    <p className="eyebrow">
                        WITH THE BLESSING OF OUR FAMILIES
                    </p>

                    <h1>Anitta <em>&</em> Amal</h1>

                    <div className="fine-line">
                        <span>✦</span>
                    </div>

                    <p className="hero-subtitle">
                        A day to celebrate love, faith<br />
                        and the beginning of forever.
                    </p>

                    <a className="outline-link" href="#details">
                        JOIN US
                    </a>
                </div>

                <div className="vertical-note">
                    A BEAUTIFUL BEGINNING · 09 JANUARY 2027
                </div>

            </section>

            {/* CELEBRATION DETAILS */}

            <section className="details section-pad" id="details">
                <div className="details-inner">
                    <p className="eyebrow">SAVE THE DATE</p>

                    <h2>The <em>Celebration</em></h2>


                    <div className="date-block date-horizontal">

                        <div className="date-item date-number">
                            <span className="date-label">THE DATE</span>
                            <span className="date-value">09</span>
                            <span className="date-subtitle">SATURDAY</span>
                        </div>

                        <div className="date-item date-month">
                            <span className="date-label">THE MONTH</span>
                            <span className="month-value">JANUARY</span>
                            <span className="year-value">2027</span>
                        </div>

                        <div className="date-item date-time">
                            <span className="date-label">THE TIME</span>
                            <span className="time-value">11:30</span>
                            <span className="time-period">IN THE MORNING</span>
                        </div>

                    </div>


                    <div className="detail-rule" />

                    <div className="event-grid">
                        <div>
                            <span className="eyebrow">THE CEREMONY</span>
                            <h3>Betrothal Function</h3>
                            <p>The ceremony will be held in the church, followed by a reception at the Parish Hall.</p>
                        </div>

                        <div>
                            <span className="eyebrow">THE LOCATION</span>
                            <h3>St.Thomas Forane Church Thottumukkam</h3>

                            <p>
                                <a
                                    className="map-link"
                                    href={LOCATION_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Open in Google Maps
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* OUR MEMORIES */}

            <section className="memories" id="memories">
                <MemoriesGallery />
            </section>


            {/* ROMANTIC QUOTE */}

            <section className="quote-section">
                <div className="quote-mark">“</div>
                <blockquote>
                    Love is patient, love is kind.
                </blockquote>
                <p>1 CORINTHIANS 13:4</p>
            </section>


            {/* RSVP */}

            <section className="rsvp section-pad" id="rsvp">
                <p className="eyebrow">WE WOULD LOVE TO SEE YOU</p>

                <h2>
                    Be part of our<br />
                    <em>special day.</em>
                </h2>

                <p className="rsvp-copy">
                    Your presence is the most precious gift.<br />
                    We look forward to celebrating with you.
                </p>

                <a
                    className="outline-link dark"
                    href={LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GET DIRECTIONS
                </a>

                <p className="small-note">
                    Tap to open the venue in Google Maps.
                </p>

                <p className="footer-names">
                    ANITTA <span>&</span> AMAL
                </p>

                <p className="footer-date">
                    09 · 01 · 2027
                </p>
            </section>

        </main>
    );
}

createRoot(document.getElementById("root")).render(<App />);
