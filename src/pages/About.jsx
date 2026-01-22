import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CallToAction from "../components/CallToAction.jsx";
import { teamMembers, journeySteps, teamPhilosophy } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const heroRef = useRef(null);
    const journeyRef = useRef(null);

    useEffect(() => {
        // Refresh ScrollTrigger to recalculate positions after navigation
        ScrollTrigger.refresh();
        
        // Small timeout to ensure DOM is fully ready after route change
        const timer = setTimeout(() => {
            const ctx = gsap.context(() => {
                // Hero animation
                gsap.fromTo(
                    heroRef.current?.querySelectorAll(".animate-in"),
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.2,
                        duration: 1,
                        ease: "power3.out",
                    }
                );

                // Journey sections animation
                const journeySections = journeyRef.current?.querySelectorAll(".journey-step");
                journeySections?.forEach((section) => {
                    gsap.fromTo(
                        section,
                        { x: -50, opacity: 0 },
                        {
                            x: 0,
                            opacity: 1,
                            duration: 0.8,
                            scrollTrigger: {
                                trigger: section,
                                start: "top 85%",
                                end: "bottom 60%",
                                toggleActions: "play none none reverse",
                            },
                        }
                    );
                });
            });

            return () => ctx.revert();
        }, 100);

        return () => {
            clearTimeout(timer);
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section ref={heroRef} className="about-hero">
                <div className="container mx-auto px-4 sm:px-5 py-8 sm:py-12 lg:py-20">
                    <h1 className="animate-in text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-ash-black mb-4 sm:mb-6">
                        <span className="text-gradient">WHY FIGORA?</span>
                    </h1>
                    <p className="animate-in text-sm sm:text-base lg:text-xl text-dark-100 max-w-3xl">
                        From the visionary heart of Thrissur, we are a crew defined by confident action and unwavering aspiration. We don't just follow the pace of this fast-changing world; we anticipate it.
                    </p>
                </div>
            </section>

            {/* Journey Section */}
            <section ref={journeyRef} className="journey-section py-12 sm:py-16 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-grey mb-2 sm:mb-3 text-center">
                        Our <span className="text-gradient">JOURNEY</span>
                    </h2>
                    <p className="text-center text-dark-100 mb-10 sm:mb-12 lg:mb-16 max-w-2xl mx-auto text-sm sm:text-base">
                        From Humble Beginnings to Bold Ideas
                    </p>

                    <div className="journey-timeline">
                        {journeySteps.map((step, index) => (
                            <div
                                key={step.id}
                                className={`journey-step flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20 ${
                                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                }`}
                            >
                                <div className="flex-1">
                                    <h3 className="text-xl sm:text-2xl lg:text-4xl font-bold text-ash-black mb-2 sm:mb-4">
                                        {step.title}
                                    </h3>
                                    <p className="text-dark-100 text-sm sm:text-base lg:text-lg">{step.description}</p>
                                </div>
                                <div className="flex-1">
                                    <div className="journey-image rounded-xl sm:rounded-2xl overflow-hidden group">
                                        <img
                                            src={step.image}
                                            alt={step.title}
                                            className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Philosophy */}
            <section className="philosophy-section py-12 sm:py-16 lg:py-8 bg-slate-100/50">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-ash-black mb-2 sm:mb-3 text-center">
                        Our Team <span className="text-gradient">PHILOSOPHY</span>
                    </h2>
                    <p className="text-center text-dark-100 mb-10 sm:mb-12 lg:mb-16 max-w-2xl mx-auto text-sm sm:text-base">
                        At Figora, our commitment to doing the right thing, working together,
                        and thinking differently drives everything we create.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {teamPhilosophy.map((item) => (
                            <div
                                key={item.id}
                                className="philosophy-card bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 text-center transition-all duration-300 shadow-sm"
                            >
                                <div className="icon-wrapper mb-4 sm:mb-6 flex justify-center">
                                    <img src={item.icon} alt={item.title} className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 cursor-default" />
                                </div>
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 philosophy-title-hoverable">{item.title}</h3>
                                <p className="text-dark-100 text-sm sm:text-base philosophy-title-hoverable">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section py-12 sm:py-16 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-grey mb-10 sm:mb-12 lg:mb-16 text-center">
                        MEET the <span className="text-gradient">Brains, Creatives & Builders</span>
                    </h2>

                    <div className="team-grid grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8">
                        {teamMembers.map((member) => (
                            <div
                                key={member.id}
                                className="team-card group relative overflow-hidden rounded-xl sm:rounded-2xl"
                                
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-3 sm:p-4 lg:p-6">
                                    <h4 className="text-white font-bold text-sm sm:text-base lg:text-lg">{member.name}</h4>
                                    <p className="text-primary text-xs sm:text-sm">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Careers Section */}
            <section id="careers" className="careers-section py-12 sm:py-16 lg:py-20 bg-slate-100/50">
                <div className="container mx-auto px-4 sm:px-5 text-center">
                    <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-ash-black mb-4 sm:mb-6">
                        Shape Your Future With <span className="text-gradient">FIGORA</span>
                    </h2>
                    <p className="text-dark-100 mb-6 sm:mb-8 lg:mb-10 max-w-2xl mx-auto text-sm sm:text-base">
                        Start Your Career with Figora
                    </p>
                    <a
                        href="mailto:careers@figora.com"
                        className="magnetic-btn inline-block btn-gradient py-3 px-6 sm:py-4 sm:px-10 rounded-full font-semibold text-sm sm:text-base"
                    >
                        SHOOT YOUR RESUME
                    </a>
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default About;
