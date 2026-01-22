import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Works = () => {
    const marqueeRef = useRef(null);
    const marqueeInnerRef = useRef(null);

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

    // Infinite marquee animation
    useEffect(() => {
        if (marqueeInnerRef.current) {
            const marqueeContent = marqueeInnerRef.current;
            const marqueeWidth = marqueeContent.scrollWidth / 2;

            gsap.to(marqueeContent, {
                x: -marqueeWidth,
                duration: 30,
                ease: "none",
                repeat: -1,
            });
        }
    }, []);

    const instagramCards = [
        "https://www.instagram.com/reel/DTcp0lGjzvX/?autoplay=1",
        "https://www.instagram.com/reel/DTKnwgbGFFq/?autoplay=1",
        "https://www.instagram.com/reel/DTAvYh_ks5Q/?autoplay=1",
    ];

    const CardContent = ({ url }) => (
        <div className="instagram-card flex-shrink-0 w-[300px] sm:w-[350px] lg:w-[400px] h-[400px] sm:h-[450px] lg:h-[500px]">
            <blockquote
                className="instagram-media h-full"
                data-instgrm-captioned
                data-instgrm-permalink={url}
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
                }}
            />
        </div>
    );

    return (
        <section id="works" className="works-section py-12 sm:py-16 lg:py-32 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="section-header mb-8 sm:mb-12 lg:mb-16">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-ash-black mb-3 sm:mb-6">
                                Our <span className="text-gradient">Works</span>
                            </h2>
                            <p className="text-dark-100 max-w-2xl text-sm sm:text-base lg:text-lg">
                                Built for the Scroll. Engineered for Results. From startup makeovers to
                                enterprise growth, our portfolio is a mix of creativity, strategy and pure
                                ROI.
                            </p>
                        </div>
                        <a
                            href="https://www.instagram.com/figora.co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:text-purple-700 transition-colors font-semibold"
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            @figora.co
                        </a>
                    </div>
                </div>
            </div>

            {/* Infinite Marquee */}
            <div ref={marqueeRef} className="w-full overflow-hidden">
                <div 
                    ref={marqueeInnerRef}
                    className="flex gap-6 sm:gap-8"
                    style={{ width: "fit-content" }}
                >
                    {/* Original cards */}
                    {instagramCards.map((url, index) => (
                        <CardContent key={`card-${index}`} url={url} />
                    ))}
                    {/* Duplicated cards for seamless loop */}
                    {instagramCards.map((url, index) => (
                        <CardContent key={`card-dup-${index}`} url={url} />
                    ))}
                </div>
            </div>

            {/* Explore CTA */}
            <div className="container mx-auto px-4 sm:px-5">
                <div className="text-center mt-8 sm:mt-12">
                    <Link
                        to="/works"
                        className="magnetic-btn inline-block btn-gradient-outline py-3 px-6 sm:py-4 sm:px-10 rounded-full font-semibold text-sm sm:text-base"
                        style={{ fontFamily: 'Alika Misely, cursive' }}
                    >
                        EXPLORE ALL WORKS
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Works;
