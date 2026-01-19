import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { performanceImages, performanceImgPositions } from "../constants/index.js";
import {useMediaQuery} from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

const Performance = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
    const sectionRef = useRef(null);

    useGSAP(
        () => {
            const sectionEl = sectionRef.current;
            if (!sectionEl) return;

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
            ScrollTrigger.create({
                trigger: sectionEl,
                start: "top top",
                end: "+=150%", // Slower scroll - increased from 80% to 150%
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                animation: mainTl,
                scrub: 2, // Smoother, slower scrub
                invalidateOnRefresh: true,
            });
        },
        { scope: sectionRef, dependencies: [isMobile] }
    );

    return (
        <section id="performance" ref={sectionRef} style={{ fontFamily: "'Alika Misely', cursive" }}>
            <div className="stories-container">
                <h2 style={{ fontFamily: "'Alika Misely', cursive" }}>The Stories We Tell</h2>

                <div className="wrapper">
                    {performanceImages.map((item, index) => (
                        <img
                            key={index}
                            src={item.src}
                            className={item.id}
                            alt={item.alt || `Client ${index + 1}`}
                        />
                    ))}
                </div>

                <div className="content">
                    <p style={{ fontFamily: "'Alika Misely', cursive" }}>
                        As Your Premier Digital Marketing Partner, we deliver high ROI SEO services, powerful branding solutions, and content strategy that converts prospects into buyers.
                    </p>
                </div>
            </div>
        </section>
    )
}
export default Performance
