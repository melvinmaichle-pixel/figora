import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { blogPosts, blogCategories } from "../constants/index.js";
import CallToAction from "../components/CallToAction.jsx";

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const heroRef = useRef(null);
    const gridRef = useRef(null);

    const filteredPosts =
        activeCategory === "all"
            ? blogPosts
            : blogPosts.filter((p) => p.category === activeCategory);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                heroRef.current.querySelectorAll(".animate-in"),
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.2,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.1,
                }
            );
        });
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const cards = gridRef.current.querySelectorAll(".blog-card");
        gsap.fromTo(
            cards,
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                stagger: 0.08,
                duration: 0.5,
                ease: "power3.out",
            }
        );
    }, [activeCategory]);

    return (
        <div className="blog-page">
            {/* Hero Section */}
            <section ref={heroRef} className="blog-hero py-8 sm:py-12 lg:py-20">
                <div className="container mx-auto px-4 sm:px-5">
                    <h1 className="animate-in text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-ash-black mb-4 sm:mb-6">
                        Ideas & <span className="text-gradient">Insights</span>
                    </h1>
                    <p className="animate-in text-sm sm:text-base lg:text-xl text-dark-100 max-w-3xl">
                        Industry insights, tips, and thoughts from our team of digital experts.
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="category-filter py-6 sm:py-8 lg:py-10">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 justify-center">
                        <button
                            onClick={() => setActiveCategory("all")}
                            className={`category-btn px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-semibold text-xs sm:text-sm lg:text-base transition-all duration-300 ${
                                activeCategory === "all"
                                    ? "bg-primary text-white"
                                    : "bg-transparent border border-dark-100 text-dark-100 hover:border-primary hover:text-primary"
                            }`}
                        >
                            ALL
                        </button>
                        {blogCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.slug)}
                                className={`category-btn px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-semibold text-xs sm:text-sm lg:text-base transition-all duration-300 ${
                                    activeCategory === category.slug
                                        ? "bg-primary text-white"
                                        : "bg-transparent border border-dark-100 text-dark-100 hover:border-primary hover:text-primary"
                                }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="blog-grid py-6 sm:py-8 lg:py-10">
                <div className="container mx-auto px-4 sm:px-5">
                    <div
                        ref={gridRef}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
                    >
                        {filteredPosts.map((post) => (
                            <Link
                                key={post.id}
                                to="/services"
                                className="blog-card group block rounded-xl sm:rounded-2xl overflow-hidden bg-white hover:bg-slate-50 transition-all duration-300 shadow-sm"
                            >
                                <div className="image-wrapper overflow-hidden relative">
                                    <img
                                        src={post.image || "/public/default-image.png"}
                                        alt={post.title}
                                        className="w-full h-40 sm:h-48 lg:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <span className="category-badge absolute top-3 left-3 sm:top-4 sm:left-4 bg-primary text-white text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase">
                                        {post.categoryLabel}
                                    </span>
                                </div>
                                <div className="p-4 sm:p-5 lg:p-6">
                                    <h4 className="text-base sm:text-lg lg:text-xl font-bold text-ash-black uppercase group-hover:text-primary transition-colors line-clamp-2">
                                        {post.title}
                                    </h4>
                                    <p className="text-sm sm:text-base text-dark-100 mt-2 sm:mt-3 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-dark-200/50">
                                        <span className="text-xs sm:text-sm text-dark-100">{post.date}</span>
                                        <span className="text-primary font-semibold text-xs sm:text-sm group-hover:underline">
                                            Read More →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CallToAction />
        </div>
    );
};

export default Blog;
