import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { services, faqs } from "../constants/index.js";

// Form validation helpers
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateForm = (data) => {
    const errors = {};
    
    if (!data.name.trim()) {
        errors.name = "Name is required";
    } else if (data.name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters";
    }
    
    if (!data.email.trim()) {
        errors.email = "Email is required";
    } else if (!validateEmail(data.email)) {
        errors.email = "Please enter a valid email";
    }
    
    if (!data.service) {
        errors.service = "Please select a service";
    }
    
    return errors;
};

const Contact = () => {
    const heroRef = useRef(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: "",
        message: "",
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
    const [openFaq, setOpenFaq] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            const ctx = gsap.context(() => {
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
            });
            return () => ctx.revert();
        }, 100);
        
        return () => clearTimeout(timer);
    }, []);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
        // Clear submit status when user modifies form
        if (submitStatus) {
            setSubmitStatus(null);
        }
    }, [errors, submitStatus]);

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        
        // Validate form
        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        
        setIsSubmitting(true);
        setErrors({});
        
        try {
            // Simulate API call - replace with actual form submission
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            console.log("Form submitted:", formData);
            setSubmitStatus('success');
            
            // Reset form on success
            setFormData({
                name: "",
                email: "",
                service: "",
                message: "",
            });
        } catch (error) {
            console.error("Form submission error:", error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    }, [formData]);

    const toggleFaq = useCallback((id) => {
        setOpenFaq(prev => prev === id ? null : id);
    }, []);

    return (
        <div className="contact-page bg-slate-50">
            {/* Hero Section */}
            <section ref={heroRef} className="contact-hero py-8 sm:py-12 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h1 className="animate-in text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-ash-black mb-4 sm:mb-6">
                        Take the First Step,
                        <br />
                        Let's <span className="text-gradient">TALK!</span>
                    </h1>
                    <p className="animate-in text-sm sm:text-base lg:text-xl text-dark-100 max-w-3xl">
                        We'd love to hear about your ideas, projects, or challenges.
                    </p>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="contact-form-section py-12 sm:py-16 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
                        {/* Interactive Form */}
                        <div className="form-wrapper">
                            <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-ash-black mb-6 sm:mb-8 lg:mb-10">
                                COMPLETE THIS..
                            </h2>

                            {/* Status Messages */}
                            {submitStatus === 'success' && (
                                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg" role="alert">
                                    <p className="font-semibold">Thank you for your message!</p>
                                    <p className="text-sm">We'll get back to you within 24 hours.</p>
                                </div>
                            )}
                            
                            {submitStatus === 'error' && (
                                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg" role="alert">
                                    <p className="font-semibold">Oops! Something went wrong.</p>
                                    <p className="text-sm">Please try again or contact us directly.</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form space-y-8" noValidate>
                                <div className="form-group">
                                    <label htmlFor="name" className="text-dark-100 mb-2 block">My name is</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name"
                                        className={`w-full bg-transparent border-b-2 ${errors.name ? 'border-red-500' : 'border-slate-300'} text-ash-black py-3 px-0 focus:outline-none focus:border-primary transition-colors text-base sm:text-lg lg:text-xl`}
                                        aria-invalid={errors.name ? "true" : "false"}
                                        aria-describedby={errors.name ? "name-error" : undefined}
                                        disabled={isSubmitting}
                                    />
                                    {errors.name && (
                                        <p id="name-error" className="text-red-500 text-sm mt-1" role="alert">{errors.name}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email" className="text-dark-100 mb-2 block">
                                        You can contact me at
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className={`w-full bg-transparent border-b-2 ${errors.email ? 'border-red-500' : 'border-slate-300'} text-ash-black py-3 px-0 focus:outline-none focus:border-primary transition-colors text-base sm:text-lg lg:text-xl`}
                                        aria-invalid={errors.email ? "true" : "false"}
                                        aria-describedby={errors.email ? "email-error" : undefined}
                                        disabled={isSubmitting}
                                    />
                                    {errors.email && (
                                        <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">{errors.email}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="service" className="text-dark-100 mb-2 block">
                                        I am looking for service
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className={`w-full bg-transparent border-b-2 ${errors.service ? 'border-red-500' : 'border-slate-300'} text-ash-black py-3 px-0 focus:outline-none focus:border-primary transition-colors text-base sm:text-lg lg:text-xl cursor-pointer`}
                                        aria-invalid={errors.service ? "true" : "false"}
                                        aria-describedby={errors.service ? "service-error" : undefined}
                                        disabled={isSubmitting}
                                    >
                                        <option value="" className="bg-white">
                                            Select a Service
                                        </option>
                                        {services.map((service) => (
                                            <option
                                                key={service.id}
                                                value={service.slug}
                                                className="bg-white"
                                            >
                                                {service.title}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.service && (
                                        <p id="service-error" className="text-red-500 text-sm mt-1" role="alert">{errors.service}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="text-dark-100 mb-2 block">
                                        I would like to share more about my project
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your project..."
                                        rows="4"
                                        className="w-full bg-transparent border-b-2 border-slate-300 text-ash-black py-3 px-0 focus:outline-none focus:border-primary transition-colors text-base sm:text-lg lg:text-xl resize-none"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="magnetic-btn btn-gradient py-4 px-10 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            SENDING...
                                        </>
                                    ) : (
                                        'SEND MESSAGE'
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="contact-info space-y-6 sm:space-y-8 lg:space-y-10">
                            <div className="info-card">
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black mb-2 sm:mb-3">SEND A MESSAGE</h3>
                                <a
                                    href="mailto:hello@figora.com"
                                    className="text-primary text-sm sm:text-base lg:text-lg hover:underline"
                                >
                                    hello@figora.com
                                </a>
                            </div>

                            <div className="info-card">
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black mb-2 sm:mb-3">CALL US</h3>
                                <a
                                    href="tel:+918891182030"
                                    className="text-primary text-sm sm:text-base lg:text-lg hover:underline"
                                >
                                    +91 8891182030
                                </a>
                            </div>

                            <div className="info-card">
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black mb-2 sm:mb-3">VISIT US</h3>
                                <p className="text-dark-100 text-sm sm:text-base">
                                    Figora Digital Agency
                                    <br />
                                    Thrissur, Kerala
                                </p>
                            </div>

                            <div className="info-card">
                                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black mb-2 sm:mb-3">LET'S CONNECT!</h3>
                                <div className="social-links flex gap-3 sm:gap-4 mt-3 sm:mt-4">
                                                                        <a
                                                                            href="https://wa.me/918891182030"
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="social-icon w-12 h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                                                                            aria-label="Contact us on WhatsApp"
                                                                        >
                                                                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.031-.967-.273-.099-.472-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.363.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.617h-.001a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374A9.86 9.86 0 012.1 12.045c0-5.455 4.436-9.89 9.892-9.89 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.902 6.991c-.003 5.455-4.438 9.89-9.893 9.89zm8.413-18.303A11.815 11.815 0 0011.993 0C5.373 0 0 5.373 0 12.045c0 2.124.555 4.199 1.607 6.032L.057 24l6.084-1.6a11.89 11.89 0 005.91 1.507h.005c6.62 0 11.998-5.373 11.998-12.045a11.89 11.89 0 00-3.509-8.486z"/>
                                                                            </svg>
                                                                        </a>
                                    <a
                                        href="https://linkedin.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon w-12 h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                                        aria-label="Follow us on LinkedIn"
                                    >
                                        <svg
                                            className="w-5 h-5 text-white"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                        >
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    <a
                                        href="https://instagram.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon w-12 h-12 rounded-full bg-dark-200/50 flex items-center justify-center hover:bg-primary transition-colors"
                                        aria-label="Follow us on Instagram"
                                    >
                                        <svg
                                            className="w-5 h-5 text-white"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                        >
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section py-12 sm:py-16 lg:py-20" aria-labelledby="faq-heading">
                <div className="container mx-auto px-4 sm:px-5">
                    <h2 id="faq-heading" className="text-2xl sm:text-3xl lg:text-5xl font-bold text-ash-black mb-10 sm:mb-12 lg:mb-16 text-center">
                        FREQUENTLY <span className="text-gradient">Asked Questions!</span>
                    </h2>

                    <div className="faq-list max-w-3xl mx-auto space-y-3 sm:space-y-4" role="list">
                        {faqs.map((faq) => (
                            <div
                                key={faq.id}
                                className="faq-item border border-dark-200/50 rounded-lg sm:rounded-xl overflow-hidden"
                                role="listitem"
                            >
                                <button
                                    onClick={() => toggleFaq(faq.id)}
                                    className="faq-question w-full flex justify-between items-center p-4 sm:p-5 lg:p-6 text-left hover:bg-dark-200/30 transition-colors gap-3"
                                    aria-expanded={openFaq === faq.id}
                                    aria-controls={`faq-answer-${faq.id}`}
                                >
                                    <span className="text-ash-black font-semibold text-sm sm:text-base lg:text-lg">
                                        {faq.question}
                                    </span>
                                    <span
                                        className={`transform transition-transform duration-300 flex-shrink-0 ${
                                            openFaq === faq.id ? "rotate-180" : ""
                                        }`}
                                        aria-hidden="true"
                                    >
                                        <svg
                                            className="w-6 h-6 text-primary"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </button>
                                <div
                                    id={`faq-answer-${faq.id}`}
                                    className={`faq-answer overflow-hidden transition-all duration-300 ${
                                        openFaq === faq.id ? "max-h-96 pb-6" : "max-h-0"
                                    }`}
                                    role="region"
                                    aria-hidden={openFaq !== faq.id}
                                >
                                    <p className="px-6 text-dark-100">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
