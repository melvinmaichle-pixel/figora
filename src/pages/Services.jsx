import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CallToAction from "../components/CallToAction.jsx";
import { services, impactStats } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const heroRef = useRef(null);
    const servicesRef = useRef(null);

    useEffect(() => {
        // Refresh ScrollTrigger to recalculate positions after navigation
        ScrollTrigger.refresh();
        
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

                // Services cards animation
                const serviceCards = servicesRef.current?.querySelectorAll(".service-card");
                serviceCards?.forEach((card, index) => {
                    gsap.fromTo(
                        card,
                        { y: 40, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.6,
                            delay: index * 0.05,
                            scrollTrigger: {
                                trigger: card,
                                start: "top 90%",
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
        <div className="services-page">
            {/* Hero Section */}
            <section ref={heroRef} className="services-hero py-8 sm:py-12 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h1 className="animate-in text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-ash-black mb-4 sm:mb-6">
                        Bold <span className="text-gradient">SERVICES</span> for
                        <br />
                        Visionary Brands.
                    </h1>
                    <p className="animate-in text-sm sm:text-base lg:text-xl text-dark-100 max-w-3xl">
                        Our services are specifically designed to meet your needs.
                    </p>
                </div>
            </section>

            {/* Solutions Section */}
            <section ref={servicesRef} className="solutions-section py-10 sm:py-14 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-ash-black mb-4 sm:mb-6">
                        SOLUTIONS <span className="text-gradient">We Provide</span>
                    </h2>

                    <div className="services-list mt-6 sm:mt-8 lg:mt-12">
                        {services.slice(0, 6).map((service, index) => (
                            <Link
                                key={service.id}
                                to={`/services/${service.slug}`}
                                className="service-card group flex flex-col lg:flex-row items-start gap-3 sm:gap-4 lg:gap-6 py-4 sm:py-6 lg:py-8 border-b border-dark-200/50 hover:bg-dark-200/20 px-3 sm:px-4 rounded-lg transition-all duration-300"
                            >
                                <span className="service-number text-primary font-bold text-base sm:text-lg lg:text-xl">
                                    {String(index + 1).padStart(2, "0")}.
                                </span>
                                <div className="flex-1">
                                    <h3 className="text-lg sm:text-xl lg:text-3xl font-bold text-ash-black mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-dark-100 max-w-2xl">{service.description}</p>
                                    {service.subServices && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {service.subServices.map((sub) => (
                                                <span
                                                    key={sub}
                                                    className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full"
                                                >
                                                    {sub}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="service-image hidden lg:block lg:w-48 h-32 rounded-xl overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Stats Section */}
            <section className="impact-section py-10 sm:py-14 lg:py-20 bg-slate-100/50">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-ash-black mb-4 sm:mb-6 text-center">
                        We Deliver <span className="text-gradient">IMPACT</span>
                        <br />
                        Let's Create Yours
                    </h2>
                    <p className="text-sm sm:text-base text-center text-dark-100 mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto">
                        Turn your vision into measurable results that drive your business forward.
                    </p>

                    <div className="stats-marquee overflow-hidden">
                        <div className="stats-track flex gap-4 sm:gap-6 lg:gap-8 animate-marquee">
                            {[...impactStats, ...impactStats].map((stat, index) => (
                                <div
                                    key={index}
                                    className="stat-card flex-shrink-0 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 min-w-[140px] sm:min-w-[180px] lg:min-w-[200px] text-center shadow-sm"
                                >
                                    <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2">
                                        {stat.value}
                                    </h3>
                                    <p className="text-xs sm:text-sm lg:text-base text-dark-100">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="featured-projects py-10 sm:py-14 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-ash-black mb-8 sm:mb-12 lg:mb-16 text-center">
                        FEATURED <span className="text-gradient">Projects</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                        <a
                            href="https://drive.google.com/drive/folders/1xG8N0hmO_fJsqZZw39L0h4vacslQJccy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card group rounded-xl sm:rounded-2xl overflow-hidden"
                        >
                            <video
                                className="w-full h-48 sm:h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src="/videos/feature-1.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                            <div className="p-4 sm:p-5 lg:p-6 bg-slate-100">
                                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black">Project Name</h4>
                                <p className="text-sm sm:text-base text-primary">Visual Identity Design</p>
                            </div>
                        </a>
                        <div className="project-card group rounded-xl sm:rounded-2xl overflow-hidden">
                            <img
                                src="/projects/project2.webp"
                                alt="Featured Project"
                                className="w-full h-48 sm:h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="p-4 sm:p-5 lg:p-6 bg-slate-100">
                                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black">Project Name</h4>
                                <p className="text-sm sm:text-base text-primary">Logo Redesign</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-8 sm:mt-10 lg:mt-12">
                        <Link
                            to="/works"
                            className="magnetic-btn inline-block btn-gradient-outline py-3 px-6 sm:py-4 sm:px-10 rounded-full font-semibold text-sm sm:text-base"
                        >
                            EXPLORE OUR CASE STUDIES
                        </Link>
                    </div>
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default Services;
