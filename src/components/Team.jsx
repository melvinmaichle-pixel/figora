import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Team = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        const section = sectionRef.current;
        const image = imageRef.current;
        if (!section || !image) return;

        gsap.fromTo(image, 
            {
                x: -200,
            },
            {
                x: 100,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                    invalidateOnRefresh: true,
                }
            }
        );
    }, { scope: sectionRef, dependencies: [] });

    return (
        <section id="team" ref={sectionRef} className="team-section py-2 sm:py-3 lg:py-4 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px]">
                    <div className="flex flex-col pl-8 sm:pl-16 lg:pl-24" style={{ fontFamily: "'Alika Misely', cursive" }}>
                        <h2 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-ash-black">
                            Our Story
                        </h2>
                        <span className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-gradient" style={{ fontFamily: "'Alika Misely', cursive" }}>
                            Portfolio
                        </span>
                    </div>
                    <div className="flex items-center justify-center mt-8 lg:mt-0 pr-4 sm:pr-8 lg:pr-12">
                        <img 
                            ref={imageRef}
                            src="/teamfig.png" 
                            alt="Team" 
                            className="w-[340px] sm:w-[420px] lg:w-[560px] xl:w-[650px] h-auto rounded-3xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team;
