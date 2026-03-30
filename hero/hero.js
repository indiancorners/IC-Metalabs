import { gsap, ScrollTrigger } from "../utils/gsap-init.js";

const isDesktop = window.innerWidth > 768;

const initHero = () => {
    // Scroll Parallax (Applied to any layer left with data-depth)
    gsap.utils.toArray(".hero .layer").forEach((el) => {
        const depth = parseFloat(el.dataset.depth) || 0.2;

        gsap.to(el, {
            y: depth * 150, // Parallax down
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Animate glow circle to section 2: Zoom out and shift left
    gsap.to(".glow-circle", {
        scale: 0.65,
        x: "-30vw", // Move left
        scrollTrigger: {
            trigger: ".section-2",
            start: "top 80%",
            end: "center center",
            scrub: 1.5
        }
    });

    // Custom Negative Cursor Integration
    const cursor = document.querySelector('.custom-cursor');
    if (cursor && isDesktop) {
        let curX = window.innerWidth / 2, curY = window.innerHeight / 2;
        let tgX = curX, tgY = curY;
        
        window.addEventListener('mousemove', (e) => {
            tgX = e.clientX;
            tgY = e.clientY;
        });

        gsap.ticker.add(() => {
            curX += (tgX - curX) * 0.3; // Responsive cursor follow
            curY += (tgY - curY) * 0.3;
            gsap.set(cursor, { x: curX, y: curY, force3D: true });
        });
        
        const interactives = document.querySelectorAll('a, button');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2, duration: 0.3 }));
            el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, duration: 0.3 }));
        });
    }

    // Cursor Tracking Background Glow (Desktop Only)
    if (isDesktop) {
        let mouse = { x: 0, y: 0 };
        let current = { x: 0, y: 0 };

        const trackCircle = document.querySelector("#track-circle");

        window.addEventListener("mousemove", (e) => {
            mouse.x = (e.clientX / window.innerWidth - 0.5);
            mouse.y = (e.clientY / window.innerHeight - 0.5);
        });

        const ticker = () => {
            if (!trackCircle) return;
            // Lerp logic increased by 10% from 0.05 -> 0.055
            current.x += (mouse.x - current.x) * 0.055;
            current.y += (mouse.y - current.y) * 0.055;

            const range = 60; // Max movement range
            const depth = 0.1; // Slow background depth

            const moveX = current.x * depth * range * 10;
            const moveY = current.y * depth * range * 10;
            
            gsap.set(trackCircle, {
                x: moveX,
                y: moveY,
                force3D: true
            });
        };

        gsap.ticker.add(ticker);
    }
};

document.addEventListener("DOMContentLoaded", initHero);
