/* ============================================================
   animations.js — Art Portfolio movement layer
   Requires GSAP + ScrollTrigger loaded BEFORE this file.
   Positions / layout are never changed — only opacity,
   transform (translate) and background-position.
   ============================================================ */

(function () {
    "use strict";

    // Guard: if GSAP failed to load, exit quietly (no broken page)
    if (typeof gsap === "undefined") return;
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    // --------------------------------------------------------
    // Helper: subtle reveal for elements with a selector
    // --------------------------------------------------------
    function reveal(selector, vars, trigger) {
        var els = document.querySelectorAll(selector);
        if (!els.length) return;
        gsap.from(els, Object.assign({
            scrollTrigger: trigger || selector,
            duration: 1,
            opacity: 0,
            ease: "power3.out"
        }, vars || {}));
    }

    // --------------------------------------------------------
    // 1. GLOBAL — every page
    // --------------------------------------------------------
    function globalAnimations() {
        // Nav fades in
        gsap.from("nav", { duration: 1, opacity: 0, y: -20, ease: "power2.out" });

        // Hero text entrance (staggered)
        gsap.from(".hero .content h4, .hero .content h1, .hero .content h3", {
            duration: 1.2,
            y: 40,
            opacity: 0,
            stagger: 0.15,
            ease: "power3.out",
            delay: 0.2
        });

        // Footer fade
        if (document.querySelector("footer")) {
            gsap.from("footer", {
                scrollTrigger: "footer",
                duration: 1.2,
                y: 40,
                opacity: 0,
                ease: "power3.out"
            });
        }

        // Logo gentle float on hover (movement, no layout shift)
        var logo = document.querySelector(".logo");
        if (logo) {
            logo.addEventListener("mouseenter", function () {
                gsap.to(logo, { y: -6, duration: 0.3, ease: "power2.out" });
            });
            logo.addEventListener("mouseleave", function () {
                gsap.to(logo, { y: 0, duration: 0.3, ease: "power2.out" });
            });
        }
    }

    // --------------------------------------------------------
    // 2. INDEX PAGE — about + artwork cards + parallax
    // --------------------------------------------------------
    function indexAnimations() {
        // About image slides from left
        reveal(".about .main img", { x: -60, duration: 1.2 });

        // About text slides from right (staggered)
        reveal(".about-text h2, .about-text h5, .about-text p, .about-text .button",
            { x: 60, stagger: 0.12 }, ".about");

        // ArtWorks heading
        reveal(".service .title h2", { y: 30 }, ".service");

        // ArtWorks cards stagger
        reveal(".service .card", { y: 50, stagger: 0.1, duration: 0.9 }, ".service");

        // Subtle parallax on hero background (background-position only)
        gsap.to(".hero", {
            backgroundPosition: "50% 60%",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // --------------------------------------------------------
    // 3. PROJECT PAGES (project 1–4) — .main blocks
    // --------------------------------------------------------
    function projectAnimations() {
        // Each .main block: image from left, text from right
        document.querySelectorAll(".about .main").forEach(function (block) {
            var img = block.querySelector("img");
            var text = block.querySelector(".about-text");

            if (img) {
                gsap.from(img, {
                    scrollTrigger: block,
                    duration: 1.1,
                    x: -70,
                    opacity: 0,
                    ease: "power3.out"
                });
            }
            if (text) {
                gsap.from(text, {
                    scrollTrigger: block,
                    duration: 1.1,
                    x: 70,
                    opacity: 0,
                    ease: "power3.out",
                    delay: 0.1
                });
            }
        });

        // Subtle parallax on hero background
        gsap.to(".hero", {
            backgroundPosition: "50% 60%",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // --------------------------------------------------------
    // 4. PROJECT 5 (Others) — .card grid (12 cards)
    // --------------------------------------------------------
    function othersAnimations() {
        // Heading + subtitle
        reveal("h6", { y: 40 }, "h6");
        reveal("h7", { y: 30 }, "h7");

        // First 6 cards stagger from bottom
        var cards = document.querySelectorAll(".about .card");
        if (cards.length) {
            gsap.from(cards, {
                scrollTrigger: ".about",
                duration: 0.8,
                y: 60,
                opacity: 0,
                stagger: 0.08,
                ease: "power3.out"
            });

            // Hover lift (extra movement on top of existing CSS hover)
            cards.forEach(function (card) {
                card.addEventListener("mouseenter", function () {
                    gsap.to(card, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                card.addEventListener("mouseleave", function () {
                    gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            });
        }

        // Parallax hero
        gsap.to(".hero", {
            backgroundPosition: "50% 60%",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // --------------------------------------------------------
    // Router: detect page and run the correct animations
    // --------------------------------------------------------
    function init() {
        globalAnimations();

        var path = window.location.pathname.toLowerCase();

        if (path.indexOf("project 5") !== -1) {
            othersAnimations();
        } else if (path.indexOf("project") !== -1) {
            projectAnimations();
        } else if (document.querySelector(".service")) {
            // index.html (has the ArtWorks card grid)
            indexAnimations();
        } else {
            // fallback: treat any other page as a project page
            projectAnimations();
        }
    }

    // Run when DOM is ready (works whether script is in <head> or <body>)
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();