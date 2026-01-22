import { Link } from "react-router-dom";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CallToAction = () => {
    const sectionRef = useRef(null);

    useGSAP(() => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.fromTo(
            section.querySelectorAll(".animate-cta"),
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                stagger: 0.2,
                duration: 0.8,
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                    invalidateOnRefresh: true,
                },
            }
        );
    }, { scope: sectionRef, dependencies: [] });

    return (
        <section
            ref={sectionRef}
            id="cta"
            className="cta-section py-12 sm:py-16 lg:py-32 relative overflow-hidden"
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-purple-500/20 pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-5 relative z-10">
                <div className="cta-content text-center max-w-4xl mx-auto">
                    <h2 className="animate-cta text-xl sm:text-2xl md:text-3xl lg:text-6xl font-bold text-ash-black mb-4 sm:mb-6">
                        
                        <br />
                        Shouldn't your brand's story be the one <span className="text-gradient">everyone remembers?</span>
                    </h2>

                    <p className="animate-cta text-dark-100 text-sm sm:text-base lg:text-xl mb-6 sm:mb-8 lg:mb-10 max-w-2xl mx-auto">
                        Memorable stories are expertly crafted, not accidental. Ready to amplify your voice and leave a lasting impression?
                    </p>

                    <Link
                        to="/contact-us"
                        className="animate-cta magnetic-btn inline-block btn-gradient py-3 px-8 sm:py-4 sm:px-12 rounded-full font-semibold text-sm sm:text-base lg:text-lg"
                        style={{ fontFamily: 'Alika Misely, cursive' }}
                    >
                        CONNECT WITH US
                    </Link>
                </div>

                {/* Decorative Elements */}
                <div className="decorative-shapes absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="shape-1 absolute top-10 left-10 w-20 h-20 rounded-full bg-primary/10 blur-xl" />
                    <div className="shape-2 absolute bottom-10 right-10 w-32 h-32 rounded-full bg-purple-500/10 blur-xl" />
                    <div className="shape-3 absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-primary/5 blur-lg" />
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
