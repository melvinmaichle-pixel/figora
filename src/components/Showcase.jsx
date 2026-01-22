import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Counter component for animated numbers
const AnimatedCounter = ({ target, suffix = "", duration = 2 }) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    
                    // Animate count from 0 to target
                    const obj = { value: 0 };
                    gsap.to(obj, {
                        value: target,
                        duration: duration,
                        ease: "power2.out",
                        onUpdate: () => {
                            setCount(Math.floor(obj.value));
                        },
                    });
                }
            },
            { threshold: 0.5 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    }, [target, duration]);

    return (
        <span ref={counterRef}>
            {count}{suffix}
        </span>
    );
};

const Showcase = () => {
    const sectionRef = useRef(null);
    const pinWrapperRef = useRef(null);

    useGSAP(() => {
        const trigger = ScrollTrigger.create({
            trigger: pinWrapperRef.current,
            start: 'top top',
            end: '+=100%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
        });

        return () => {
            trigger.kill();
        };
    }, { scope: pinWrapperRef, dependencies: [] });

    return (
        <div ref={pinWrapperRef} className="showcase-pin-wrapper">
            <section id="showcase" ref={sectionRef} aria-label="Company achievements">
                <div className="content">
                    {/* Impact Stats Section */}
                    <div className="impact-stats-section py-10 sm:py-14 lg:py-20">
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-ash-black mb-4 sm:mb-6 text-center">
                            Achievements, <span className="text-gradient">Documented</span>
                        </h2>
                        <p className="text-sm sm:text-base text-center text-dark-100 mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto" style={{ fontFamily: 'Alika Misely, cursive' }}>
                            Turn your vision into measurable results that drive your business forward.
                        </p>

                        <div className="flex gap-4 sm:gap-6 lg:gap-8 justify-center items-center flex-wrap px-4" role="list" aria-label="Company statistics">
                            <div className="stat-card flex-shrink-0 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 min-w-[140px] sm:min-w-[180px] lg:min-w-[200px] text-center shadow-sm" role="listitem">
                                <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">
                                    <AnimatedCounter target={30} suffix="+" duration={2} />
                                </h3>
                                <p className="text-xs sm:text-sm lg:text-base text-dark-100" style={{ fontFamily: 'Alika Misely, cursive' }}>clients</p>
                            </div>
                            <div className="stat-card flex-shrink-0 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 min-w-[140px] sm:min-w-[180px] lg:min-w-[200px] text-center shadow-sm" role="listitem">
                                <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">
                                    <AnimatedCounter target={3} suffix="+" duration={1.5} />
                                </h3>
                                <p className="text-xs sm:text-sm lg:text-base text-dark-100" style={{ fontFamily: 'Alika Misely, cursive' }}>countries</p>
                            </div>
                            <div className="stat-card flex-shrink-0 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 min-w-[140px] sm:min-w-[180px] lg:min-w-[200px] text-center shadow-sm" role="listitem">
                                <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">
                                    <AnimatedCounter target={175} suffix="" duration={2.5} />
                                </h3>
                                <p className="text-xs sm:text-sm lg:text-base text-dark-100" style={{ fontFamily: 'Alika Misely, cursive' }}>ROAS</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Showcase;
