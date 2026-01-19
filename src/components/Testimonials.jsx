import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { testimonials } from "../constants/index.js";

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const sliderRef = useRef(null);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        const slide = sliderRef.current.querySelector(".testimonial-slide.active");
        gsap.fromTo(
            slide,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );
    }, [activeIndex]);

    // Auto-play
    useEffect(() => {
        const interval = setInterval(nextSlide, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="testimonials" className="testimonials-section py-12 sm:py-16 lg:py-32">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-10 sm:mb-12 lg:mb-16">
                    <div>
                        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-ash-black">
                            What Our <span className="text-gradient">Partners</span>
                            <br />
                            Say
                        </h2>
                        <p className="text-dark-100 max-w-md mt-2 text-sm sm:text-base">
                            Hear what our satisfied clients have to say about us.
                        </p>
                    </div>

                    <div className="nav-buttons flex gap-2 sm:gap-4">
                        <button
                            onClick={prevSlide}
                            className="nav-btn w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                        >
                            <svg
                                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="nav-btn w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                        >
                            <svg
                                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                <div ref={sliderRef} className="testimonials-slider">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={`testimonial-slide ${
                                index === activeIndex ? "active" : "hidden"
                            }`}
                        >
                            <div className="testimonial-card bg-white shadow-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12">
                                <p className="text-ash-black text-sm sm:text-base lg:text-2xl leading-relaxed mb-5 sm:mb-8">
                                    "{testimonial.quote}"
                                </p>

                                <div className="flex items-center gap-3 sm:gap-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="text-ash-black font-bold text-sm sm:text-base lg:text-lg">
                                            {testimonial.name}
                                        </h4>
                                        <p className="text-primary text-xs sm:text-sm">
                                            {testimonial.role}, {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Dots */}
                    <div className="dots flex justify-center gap-1.5 sm:gap-2 mt-6 sm:mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                                    index === activeIndex
                                        ? "bg-primary w-6 sm:w-8"
                                        : "bg-slate-300 hover:bg-slate-400"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
