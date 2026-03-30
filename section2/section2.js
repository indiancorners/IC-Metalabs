import { gsap, ScrollTrigger } from "../utils/gsap-init.js";

const initSection2 = () => {
    // Background text slow parallax
    const bgText = document.querySelector(".section-2 .bg-text");
    if (bgText) {
        gsap.to(bgText, {
            yPercent: 30, // Moves down slightly relative to itself
            scale: 1.05,
            scrollTrigger: {
                trigger: ".section-2",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // Foreground cards parallax
    gsap.utils.toArray(".section-2 .card.layer").forEach((el) => {
        const depth = parseFloat(el.dataset.depth) || 0.2;

        gsap.to(el, {
            y: depth * -100, // Move up as we scroll down
            scrollTrigger: {
                trigger: ".section-2",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Optional subtle rotation if on desktop
    if (window.innerWidth > 768) {
        const cardA = document.querySelector(".card-a");
        const cardB = document.querySelector(".card-b");
        
        if (cardA) {
            gsap.to(cardA, {
                rotation: 2,
                scrollTrigger: {
                    trigger: ".section-2",
                    scrub: true,
                    start: "top bottom",
                    end: "bottom top"
                }
            });
        }
        
        if (cardB) {
            gsap.to(cardB, {
                rotation: -1.5,
                scrollTrigger: {
                    trigger: ".section-2",
                    scrub: true,
                    start: "top bottom",
                    end: "bottom top"
                }
            });
        }
    }
};

document.addEventListener("DOMContentLoaded", initSection2);
