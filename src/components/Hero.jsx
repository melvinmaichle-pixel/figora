import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const Hero = () => {
    const videoRef = useRef();
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [hasVideoError, setHasVideoError] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 2;
        }
    }, []);

    const handleVideoLoad = () => {
        setIsVideoLoaded(true);
    };

    const handleVideoError = () => {
        setHasVideoError(true);
        console.error("Hero video failed to load");
    };

    return (
        <section id="hero" aria-label="Hero section">
            <div className="hero-media">
                {/* Video loading placeholder */}
                {!isVideoLoaded && !hasVideoError && (
                    <div className="absolute inset-0 bg-slate-100 animate-pulse" aria-hidden="true" />
                )}
                
                {/* Hero video */}
                <video
                    ref={videoRef}
                    src="/videos/hero.mp4"
                    autoPlay
                    muted
                    playsInline
                    loop
                    onLoadedData={handleVideoLoad}
                    onError={handleVideoError}
                    className={`transition-opacity duration-500 ${isVideoLoaded ? "opacity-100" : "opacity-0"}`}
                    aria-label="Background video showcasing Figora's work"
                />
                
                {/* Fallback for video error */}
                {hasVideoError && (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20" />
                )}
                
                <div className="hero-mask">
                    <img 
                        src="/figo2.svg" 
                        alt="Figora brand logo"
                        loading="eager"
                    />
                </div>
            </div>
            
            <div className="hero-bottom-content">
                <p className="hero-tagline">
                    Marketing is <span className="text-gradient">Clarity</span> <span className="text-gradient">Conversion</span> <span className="text-gradient">Capital</span>
                </p>
                <Link 
                    to="/contact-us" 
                    className="hero-btn btn-gradient py-3 px-8 sm:py-4 sm:px-10 rounded-full font-semibold text-sm sm:text-base"
                >
                    Say Hello!
                </Link>
            </div>
        </section>
    );
};

export default Hero;
