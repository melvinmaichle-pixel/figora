import {useEffect, useRef} from "react";

const Hero = () => {
    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

    return (
        <section id="hero">
            <div className="hero-media">
                <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline loop />
                <div className="hero-mask">
                    <img src="/fignewlogo.png" alt="Figora" />
                </div>
            </div>

            {/* Removed marketing text, now in Performance.jsx */}
        </section>
    )
}
export default Hero
