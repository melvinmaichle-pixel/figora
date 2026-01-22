import { useScrollVisibility } from "../hooks/useScrollVisibility";

/**
 * Scroll to Top Button Component
 * Uses optimized scroll detection with requestAnimationFrame
 */
const ScrollToTop = () => {
    const isVisible = useScrollVisibility(300);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer btn-gradient ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            }`}
            aria-label="Scroll to top of page"
            aria-hidden={!isVisible}
            tabIndex={isVisible ? 0 : -1}
        >
            <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                aria-hidden="true"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 15l7-7 7 7"
                />
            </svg>
        </button>
    );
};

export default ScrollToTop;
