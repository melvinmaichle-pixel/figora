import { Link } from "react-router-dom";
import { blogPosts } from "../constants/index.js";

const BlogPreview = () => {
    return (
        <section id="blog-preview" className="blog-preview-section py-10 sm:py-14 lg:py-20">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="section-header mb-8 sm:mb-12 lg:mb-16">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-ash-black mb-4 sm:mb-6">
                        Featured <span className="text-gradient">BLOGS</span>
                    </h2>
                </div>

                <div className="blog-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {blogPosts.slice(0, 3).map((post) => (
                        <Link
                            key={post.id}
                            to={`/ideas/${post.slug}`}
                            className="blog-card group block rounded-xl sm:rounded-2xl overflow-hidden bg-white hover:bg-slate-50 transition-all duration-300 shadow-sm"
                        >
                            <div className="image-wrapper overflow-hidden relative">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-40 sm:h-44 lg:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <span className="category-badge absolute top-3 left-3 sm:top-4 sm:left-4 bg-primary text-white text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase">
                                    {post.categoryLabel}
                                </span>
                            </div>
                            <div className="p-4 sm:p-5 lg:p-6">
                                <h4 className="text-base sm:text-lg font-bold text-ash-black uppercase group-hover:text-primary transition-colors line-clamp-2">
                                    {post.title}
                                </h4>
                                <span className="text-primary font-semibold text-xs sm:text-sm mt-3 sm:mt-4 inline-block group-hover:underline">
                                    Read More →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-8 sm:mt-10 lg:mt-12">
                    <Link
                        to="/ideas"
                        className="magnetic-btn inline-block btn-gradient-outline py-3 px-6 sm:py-4 sm:px-10 rounded-full font-semibold text-sm sm:text-base"
                        style={{ fontFamily: 'Alika Misely, cursive' }}
                    >
                        EXPLORE ALL BLOGS
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
