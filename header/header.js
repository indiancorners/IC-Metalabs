import { ScrollTrigger } from "../utils/gsap-init.js";

const initHeader = () => {
    const header = document.querySelector(".header");

    if (!header) return;

    ScrollTrigger.create({
        start: "top -50",
        onEnter: () => header.classList.add("is-sticky"),
        onLeaveBack: () => header.classList.remove("is-sticky")
    });
};

document.addEventListener("DOMContentLoaded", initHeader);
