import { Canvas } from "@react-three/fiber";
import StudioLights from "./three/StudioLights.jsx";
import { features, featureSequence } from "../constants/index.js";
import clsx from "clsx";
import { Suspense, useEffect, useRef, useState } from "react";
import { Html } from "@react-three/drei";
import MacbookModel from "./models/Macbook.jsx";
import { useMediaQuery } from "react-responsive";
import useMacbookStore from "../store/index.js";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Loading component for 3D model
const ModelLoader = () => (
    <Html center>
        <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-primary rounded-full animate-spin" />
            <p className="text-dark-100 text-sm font-medium">Loading 3D Model...</p>
        </div>
    </Html>
);

const ModelScroll = () => {
    const groupRef = useRef(null);
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const { setTexture } = useMacbookStore();
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef(null);

    // Lazy load videos when section is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsInView(true);
                    // Preload videos
                    featureSequence.forEach((feature) => {
                        const v = document.createElement('video');
                        Object.assign(v, {
                            src: feature.videoPath,
                            muted: true,
                            playsInline: true,
                            preload: 'auto',
                            crossOrigin: 'anonymous',
                        });
                        v.load();
                    });
                }
            },
            { threshold: 0.1 }
        );

        const section = document.querySelector('#features');
        if (section) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    useGSAP(() => {
        // Set initial states for boxes
        gsap.set('.box', { opacity: 0, y: 30 });

        // 3D MODEL ROTATION ANIMATION
        const modelTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#f-canvas',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true,
            }
        });

        // SYNC THE FEATURE CONTENT
        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#f-canvas',
                start: 'top center',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true,
            }
        });

        // 3D SPIN
        if (groupRef.current) {
            modelTimeline.to(groupRef.current.rotation, { y: Math.PI * 2, ease: 'power1.inOut' });
        }

        // Content & Texture Sync using featureSequence
        featureSequence.forEach((feature, index) => {
            timeline
                .call(() => setTexture(feature.videoPath))
                .to(feature.boxClass, { opacity: 1, y: 0, duration: 0.5, delay: feature.delay || 0 }, index === 0 ? '+=0.5' : '+=0.3');
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [setTexture]);

    return (
        <group ref={groupRef}>
            <Suspense fallback={<ModelLoader />}>
                <MacbookModel scale={isMobile ? 0.05 : 0.08} position={[0, -1, 0]} />
            </Suspense>
        </group>
    );
};

const Features = () => {
    return (
        <section id="features" aria-label="Ideas and insights">
            <h2><span className="text-ash-black">Ideas &</span> <span className="text-gradient">Insights</span></h2>

            <Canvas id="f-canvas" camera={{}}>
                <StudioLights />
                <ambientLight intensity={0.5} />
                <ModelScroll />
            </Canvas>

            <div className="absolute inset-0" aria-hidden="true">
                {features.map((feature, index) => (
                    <div key={feature.id} className={clsx('box', `box${index + 1}`, feature.styles)}>
                        {feature.icon && <img src={feature.icon} alt="" aria-hidden="true" />}
                        <p>
                            {feature.highlight && <span className="text-white">{feature.highlight}</span>}
                            {feature.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Features;
