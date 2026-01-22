import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook for handling scroll visibility
 * Uses requestAnimationFrame for performance
 * @param {number} threshold - Scroll position to trigger visibility
 */
export const useScrollVisibility = (threshold = 300) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleScroll = useCallback(() => {
        setIsVisible(window.scrollY > threshold);
    }, [threshold]);

    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [handleScroll]);

    return isVisible;
};

export default useScrollVisibility;
