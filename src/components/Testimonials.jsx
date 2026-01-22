import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { testimonials } from "../constants/index.js";

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const sliderRef = useRef(null);

    const nextSlide = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prevSlide = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }, []);

    const goToSlide = useCallback((index) => {
        setActiveIndex(index);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = useCallback((e) => {
        if (e.key === "ArrowLeft") {
            prevSlide();
        } else if (e.key === "ArrowRight") {
            nextSlide();
        }
    }, [prevSlide, nextSlide]);

    useEffect(() => {
        const slide = sliderRef.current?.querySelector(".testimonial-slide.active");
        if (slide) {
            gsap.fromTo(
                slide,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
            );
        }
    }, [activeIndex]);

    // Auto-play with pause on hover/focus
    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(nextSlide, 6000);
        return () => clearInterval(interval);
    }, [isPaused, nextSlide]);

    return (
        <section 
            id="testimonials" 
            className="testimonials-section py-12 sm:py-16 lg:py-32"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            role="region"
            aria-label="Customer testimonials"
            aria-roledescription="carousel"
        >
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

                    <div className="nav-buttons flex gap-2 sm:gap-4" role="group" aria-label="Testimonial navigation">
                        <button
                            onClick={prevSlide}
                            className="nav-btn w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                            aria-label="Previous testimonial"
                        >
                            <svg
                                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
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
                            aria-label="Next testimonial"
                        >
                            <svg
                                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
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

                <div 
                    ref={sliderRef} 
                    className="testimonials-slider"
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    aria-live="polite"
                >
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={`testimonial-slide ${
                                index === activeIndex ? "active" : "hidden"
                            }`}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}
                            aria-hidden={index !== activeIndex}
                        >
                            <div className="testimonial-card bg-white shadow-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12">
                                <blockquote>
                                    <p className="text-ash-black text-sm sm:text-base lg:text-2xl leading-relaxed mb-5 sm:mb-8">
                                        "{testimonial.quote}"
                                    </p>
                                </blockquote>

                                <div className="flex items-center gap-3 sm:gap-4">
                                    <img
                                        src={testimonial.image}
                                        alt=""
                                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover"
                                        loading="lazy"
                                    />
                                    <div>
                                        <cite className="text-ash-black font-bold text-sm sm:text-base lg:text-lg not-italic">
                                            {testimonial.name}
                                        </cite>
                                        <p className="text-primary text-xs sm:text-sm">
                                            {testimonial.role}, {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Dots */}
                    <div className="dots flex justify-center gap-1.5 sm:gap-2 mt-6 sm:mt-8" role="tablist" aria-label="Testimonial slides">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                                    index === activeIndex
                                        ? "bg-primary w-6 sm:w-8"
                                        : "bg-slate-300 hover:bg-slate-400"
                                }`}
                                role="tab"
                                aria-selected={index === activeIndex}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
