// === FADE-IN PAGE ===
window.onload = () => {
    document.body.style.opacity = 1;
};

// === DARK MODE TOGGLE ===
const toggle = document.getElementById("themeToggle");
if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
    });
}

// === MOBILE MENU TOGGLE ===
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show");
    });
}

// === CLOSE MOBILE MENU WHEN LINK CLICKED ===
const navLinks = document.querySelectorAll(".navbar ul li a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navMenu.classList.contains("show")) {
            navMenu.classList.remove("show");
        }
    });
});

// === GSAP Reveal Animations ===
if (typeof gsap !== "undefined") {
    gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, 
            { opacity: 0, y: 40 },
            { 
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });
}
