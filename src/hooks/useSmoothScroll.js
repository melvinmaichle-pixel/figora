import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for smooth scrolling with Lenis
 * Handles ScrollTrigger refresh on route changes
 * Disables on mobile for better performance
 */
export const useSmoothScroll = () => {
    const location = useLocation();
    const isFirstRender = useRef(true);
    const lenisRef = useRef(null);

    // Refresh ScrollTrigger when window fully loads
    useEffect(() => {
        const handleLoad = () => {
            setTimeout(() => {
                ScrollTrigger.refresh(true);
            }, 300);
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
        }

        return () => window.removeEventListener("load", handleLoad);
    }, []);

    // Smooth scroll with Lenis (only on desktop)
    useEffect(() => {
        const isMobile = window.innerWidth < 1024;

        if (isMobile) {
            ScrollTrigger.normalizeScroll(false);
            ScrollTrigger.config({ ignoreMobileResize: true });
            return;
        }

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
        lenis.on("scroll", ScrollTrigger.update);

        return () => {
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // Scroll to top and refresh ScrollTrigger on route change
    useLayoutEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            const timer = setTimeout(() => {
                ScrollTrigger.refresh(true);
            }, 200);
            return () => clearTimeout(timer);
        }

        // Kill all existing ScrollTriggers on route change
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        // Scroll to top
        window.scrollTo(0, 0);
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        }

        // Refresh ScrollTrigger after DOM update
        const timer = setTimeout(() => {
            ScrollTrigger.refresh(true);
        }, 200);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return lenisRef;
};

export default useSmoothScroll;
