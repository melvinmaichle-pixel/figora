import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Testimonials from "../components/Testimonials.jsx";
import CallToAction from "../components/CallToAction.jsx";

gsap.registerPlugin(ScrollTrigger);

const WorksPage = () => {
    const heroRef = useRef(null);
    const gridRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Hero animation
            gsap.fromTo(
                heroRef.current.querySelectorAll(".animate-in"),
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.2,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.1,
                }
            );

            // Animate cards
            if (gridRef.current) {
                const cards = gridRef.current.querySelectorAll(".instagram-card");
                gsap.fromTo(
                    cards,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.1,
                        duration: 0.5,
                        ease: "power3.out",
                        delay: 0.3,
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        // Load Instagram embed script
        const script = document.createElement("script");
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        document.body.appendChild(script);

        script.onload = () => {
            if (window.instgrm) {
                window.instgrm.Embeds.process();
            }
        };

        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, []);

    return (
        <div className="works-page">
            {/* Hero Section */}
            <section ref={heroRef} className="works-hero py-8 sm:py-12 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h1 className="animate-in text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-ash-black mb-4 sm:mb-6">
                        Showcasing Our Creative<br />
                        <span className="text-gradient">IMPACT</span>
                    </h1>
                    <p className="animate-in text-sm sm:text-base lg:text-xl text-dark-100 max-w-3xl">
                        Our portfolio reflects the passion, precision, and purpose we bring to
                        every project. Follow us on Instagram for our latest work.
                    </p>
                </div>
            </section>

            {/* Instagram Feed Section */}
            <section className="instagram-feed py-6 sm:py-8 lg:py-10">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 lg:mb-10">
                        <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-ash-black">
                            Recent Works from Instagram
                        </h2>
                        <a
                            href="https://www.instagram.com/figora.co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:text-purple-700 transition-colors font-semibold text-sm sm:text-base"
                        >
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            @figora.co
                        </a>
                    </div>

                    <div
                        ref={gridRef}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch"
                    >
                        <div className="instagram-card h-full">
                            <blockquote
                                className="instagram-media h-full"
                                data-instgrm-captioned
                                data-instgrm-permalink="https://www.instagram.com/reel/DTcp0lGjzvX/"
                                data-instgrm-version="14"
                                style={{
                                    background: "#FFF",
                                    border: 0,
                                    borderRadius: "12px",
                                    boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                                    margin: 0,
                                    padding: 0,
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                }}
                            />
                        </div>

                        <div className="instagram-card h-full">
                            <blockquote
                                className="instagram-media h-full"
                                data-instgrm-captioned
                                data-instgrm-permalink="https://www.instagram.com/reel/DTKnwgbGFFq/"
                                data-instgrm-version="14"
                                style={{
                                    background: "#FFF",
                                    border: 0,
                                    borderRadius: "12px",
                                    boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                                    margin: 0,
                                    padding: 0,
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                }}
                            />
                        </div>

                        <div className="instagram-card h-full">
                            <blockquote
                                className="instagram-media h-full"
                                data-instgrm-captioned
                                data-instgrm-permalink="https://www.instagram.com/reel/DTAvYh_ks5Q/"
                                data-instgrm-version="14"
                                style={{
                                    background: "#FFF",
                                    border: 0,
                                    borderRadius: "12px",
                                    boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                                    margin: 0,
                                    padding: 0,
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                }}
                            />
                        </div>
                    </div>

                    {/* Follow CTA */}
                    <div className="text-center mt-8 sm:mt-10 lg:mt-12">
                        <a
                            href="https://www.instagram.com/figora.co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 sm:gap-3 btn-gradient py-3 px-6 sm:py-4 sm:px-10 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 text-sm sm:text-base"
                            style={{ fontFamily: 'Alika Misely, cursive' }}
                        >
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            FOLLOW US ON INSTAGRAM
                        </a>
                    </div>
                </div>
            </section>

            <Testimonials />
            <CallToAction />
        </div>
    );
};

export default WorksPage;
