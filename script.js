
document.addEventListener("DOMContentLoaded", () => {

// =========================
// SMOOTH SCROLLING
// =========================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


    // Scroll reveal animation
    const revealElements = document.querySelectorAll(
        ".section, .skill-card, .project-card, .journey-item, .contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // Interactive 3D cube movement
    const cube = document.querySelector(".cube");

    if (cube) {
        document.addEventListener("mousemove", (event) => {
            const x = (window.innerWidth / 2 - event.clientX) / 40;
            const y = (window.innerHeight / 2 - event.clientY) / 40;

            cube.style.transform =
                `rotateX(${y}deg) rotateY(${-x}deg)`;
        });
    }


    // Typing animation
    const typingElement = document.getElementById("typing");

    if (typingElement) {
        const words = [
            "Web Developer",
            "Python Developer",
            "Flask Developer",
            "Creative Thinker"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && charIndex === currentWord.length) {
                deleting = true;
                speed = 1200;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 400;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }


    // Mobile navigation menu
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");
            menuToggle.classList.toggle("open");

            const isOpen = navLinks.classList.contains("show");

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
    }


    // PRELOADER ANIMATION
    const preloader = document.getElementById("preloader");
    const loadingNumber = document.getElementById("loading-number");

    if (preloader && loadingNumber) {
        let progress = 0;

        const loadingInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 5) + 2;

            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);

                loadingNumber.textContent = progress;

                setTimeout(() => {
                    preloader.classList.add("hidden");
                }, 400);
            } else {
                loadingNumber.textContent = progress;
            }

        }, 70);
    }


    // MOUSE FOLLOWING GLOW ON SKILL CARDS
    const skillCards = document.querySelectorAll(".skill-card");

    skillCards.forEach(card => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });


    // FLOATING PARTICLE GENERATOR
    const particleContainer = document.getElementById("particles");

    if (particleContainer) {
        const particleCount = 22;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("span");

            particle.classList.add("particle");

            const size = Math.random() * 4 + 2;
            const duration = Math.random() * 8 + 6;
            const delay = Math.random() * 10;
            const position = Math.random() * 100;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${position}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;

            particleContainer.appendChild(particle);
        }
    }


});


// =========================
// CONTACT FORM SUBMISSION
// =========================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(".contact-submit");
        const originalText = submitButton.innerHTML;

        submitButton.innerHTML = "SENDING...";
        submitButton.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                submitButton.innerHTML = "MESSAGE SENT ✓";
                contactForm.reset();
            } else {
                submitButton.innerHTML = "FAILED TO SEND";
            }

        } catch (error) {
            submitButton.innerHTML = "CHECK CONNECTION";
        }

        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 3000);
    });
}

// =========================
// SCROLL PROGRESS BAR
// =========================

const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    scrollProgress.style.width = progress + "%";
});
// =========================
// CUSTOM CURSOR MOVEMENT
// =========================

const customCursor = document.getElementById("custom-cursor");
const cursorFollower = document.getElementById("cursor-follower");

if (customCursor && cursorFollower) {
    document.addEventListener("mousemove", (event) => {
        const x = event.clientX;
        const y = event.clientY;

        customCursor.style.left = x + "px";
        customCursor.style.top = y + "px";

        cursorFollower.style.left = x + "px";
        cursorFollower.style.top = y + "px";
    });
}
// =========================
// CURSOR HOVER INTERACTION
// =========================

if (cursorFollower) {
    const hoverElements = document.querySelectorAll(
        "a, button, input, textarea, .skill-card, .project-symbol"
    );

    hoverElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            cursorFollower.classList.add("hovering");
        });

        element.addEventListener("mouseleave", () => {
            cursorFollower.classList.remove("hovering");
        });
    });
}
// =========================
// MAGNETIC BUTTON EFFECT
// =========================

const magneticButtons = document.querySelectorAll(".magnetic-btn");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    magneticButtons.forEach((button) => {
        button.addEventListener("mousemove", (event) => {
            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "translate(0, 0)";
        });
    });
}  
// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
}
// =========================
// ACTIVE NAVIGATION
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => {
    navObserver.observe(section);
});
// =========================
// BACK TO TOP BUTTON
// =========================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 400);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}