import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { performanceImages, performanceImgPositions } from "../constants/index.js";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

const Performance = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
    const sectionRef = useRef(null);

    // Reset hero visibility on mount (when navigating to home page)
    useEffect(() => {
        const heroEl = document.querySelector("#hero");
        if (heroEl) {
            heroEl.style.visibility = "visible";
            heroEl.style.opacity = "1";
        }
        
        // Refresh ScrollTrigger after navigation
        ScrollTrigger.refresh();
        
        return () => {
            // Clean up ScrollTrigger instances on unmount
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    useGSAP(
        () => {
            const sectionEl = sectionRef.current;
            if (!sectionEl) return;

            const heroEl = document.querySelector("#hero");

            // Hide hero when Performance section reaches top (scroll-up complete)
            ScrollTrigger.create({
                trigger: sectionEl,
                start: "top top",
                end: "top top",
                onEnter: () => {
                    if (heroEl) {
                        heroEl.style.visibility = "hidden";
                        heroEl.style.opacity = "0";
                    }
                },
                onLeaveBack: () => {
                    if (heroEl) {
                        heroEl.style.visibility = "visible";
                        heroEl.style.opacity = "1";
                    }
                },
            });

            // Create the main animation timeline for parallax scatter effect
            const mainTl = gsap.timeline();

            // Parallax scatter effect - move images to their final positions with zoom
            performanceImgPositions.forEach((item, index) => {
                if (item.id === "p5") return;

                const selector = `.${item.id}`;
                const vars = {
                    scale: 1.15, // Zoom effect
                };

                if (typeof item.left === "number") vars.left = `${item.left}%`;
                if (typeof item.right === "number") vars.right = `${item.right}%`;
                if (typeof item.bottom === "number") vars.bottom = `${item.bottom}%`;
                if (item.transform) vars.transform = item.transform;

                mainTl.to(selector, {
                    ...vars,
                    duration: 1.5,
                    ease: "power2.out",
                }, index * 0.15);
            });

            // Pin the section and play parallax animation while pinned
            const trigger = ScrollTrigger.create({
                trigger: sectionEl,
                start: "top top",
                end: "+=150%",
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                animation: mainTl,
                scrub: 2,
                invalidateOnRefresh: true,
            });

            return () => {
                trigger.kill();
            };
        },
        { scope: sectionRef, dependencies: [isMobile] }
    );

    return (
        <section id="performance" ref={sectionRef} aria-label="Client stories showcase">
            <div className="stories-container">
                <h2>The Stories We Tell</h2>

                <div className="wrapper">
                    {performanceImages.map((item, index) => (
                        <img
                            key={item.id}
                            src={item.src}
                            className={`${item.id} will-change-transform`}
                            alt={item.alt || `Client project ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                        />
                    ))}
                </div>

                <div className="content">
                    <p>
                        As Your Premier Digital Marketing Partner, we deliver high ROI SEO services, powerful branding solutions, and content strategy that converts prospects into buyers.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Performance;
