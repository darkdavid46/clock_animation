"use client";

import Card from "../components/Card"

import { useEffect, useRef } from "react";
import ReactLenis from "lenis/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CardAnimation(){
    const cardContainer = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        const cards = cardRefs.current;
        const totalScrollHeight = window.innerHeight * 3;
        const positions = [14, 38, 62, 86];
        const rotations = [-15, -7.5, 7.5, 15];

        // pin cards section
        ScrollTrigger.create({
            trigger: cardContainer.current?.querySelector(".cards"),
            start: "top top",
            end: () => `+=${totalScrollHeight}`,
            pin: true,
            pinSpacing: true,
        });

        // spread cards
        cards.forEach((card, index) => {
            gsap.to(card, {
                left: `${positions[index]}%`,
                rotation: `${rotations[index]}`,
                ease: "none",
                scrollTrigger: {
                    trigger: cardContainer.current?.querySelector(".cards"),
                    start: "top top",
                    end: () => `+=${window.innerHeight}`,
                    scrub: 0.5,
                    id: `spread-${index}`,
                }
            });
        });

        // flip cards and reset rotation with stagger
        cards.forEach((card, index) => {
            const frontEl = card?.querySelector(".flip-card-front");
            const backEl = card?.querySelector(".flip-card-back");

            const staggerOffset = index * 0.05;
            const startOffset = 1 / 3 + staggerOffset;
            const endOffset = 2 / 3 + staggerOffset;

            ScrollTrigger.create({
                trigger: cardContainer.current?.querySelector(".cards"),
                start: "top top",
                end: () => `+=${totalScrollHeight}`,
                scrub: 1,
                id: `rotate-flip-${index}`,
                onUpdate: (self) => {
                    const progress = self.progress;
                    if (progress >= startOffset && progress <= endOffset) {
                        const animationProgress = (progress - startOffset) / (1 / 3);
                        const frontRotation = -180 * animationProgress;
                        const backRotation = 180 - 180 * animationProgress;
                        const cardRotation = rotations[index] * (1 - animationProgress);
                        
                        if (!frontEl) return;
                        gsap.set(frontEl, { rotateY: frontRotation, ease: "power1.out" });
                        if (!backEl) return;
                        gsap.set(backEl, { rotateY: backRotation, ease: "power1.out" });
                        gsap.set(card, {
                            xPercent: -50,
                            yPercent: -50,
                            rotate: cardRotation,
                            ease: "power1.out",
                        });
                    }
                }
            });
        });
        
    }, { scope: cardContainer });

    useEffect(() => {
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <ReactLenis root>
            <div className="card-container" ref={cardContainer}>
                <section className="hero">
                    <h1>
                        Keep scrolling to <br /> reveal the cards
                    </h1>
                </section>
                <section className="cards">
                    {[...Array(4)].map((_, index) => (
                        <Card
                            key={index}
                            id={`card-${index + 1}`}
                            frontSrc="/skull.jpg"
                            frontAlt="Card Image"
                            backText="Your card details here"
                            ref={(el) => {cardRefs.current[index] = el}}
                        />
                    ))}
                </section>
                <section className="footer">
                    <h1>Footer or Upcoming Section</h1>
                </section>
            </div>
        </ReactLenis>
    );
}