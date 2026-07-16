// ==========================================
// EduNova LMS - JavaScript
// ==========================================

// Mobile Menu
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ==========================================
// Scroll To Top Button
// ==========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================================
// Navbar Background on Scroll
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.background = "#080F1F";
        header.style.transition = "0.3s";

    } else {

        header.style.background = "rgba(11,19,43,.95)";

    }

});

// ==========================================
// Fade Animation on Scroll
// ==========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".feature-card, .course-card, .stat-card").forEach(card => {
    observer.observe(card);
});

// ==========================================
// Simple Counter Animation
// ==========================================

const counters = document.querySelectorAll(".stat-card h2");

let started = false;

window.addEventListener("scroll", () => {

    const statsSection = document.querySelector(".stats");

    if (!started && window.scrollY > statsSection.offsetTop - 400) {

        counters.forEach(counter => {

            const text = counter.innerText;

            const number = parseInt(text.replace(/\D/g, ""));

            const suffix = text.replace(/[0-9]/g, "");

            let count = 0;

            const speed = Math.ceil(number / 80);

            const updateCounter = () => {

                if (count < number) {

                    count += speed;

                    counter.innerText = count + suffix;

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = number + suffix;

                }

            };

            updateCounter();

        });

        started = true;

    }

});

// ==========================================
// Hero Button Effect
// ==========================================

const primaryBtn = document.querySelector(".btn-primary");

primaryBtn.addEventListener("mouseenter", () => {

    primaryBtn.style.transform = "translateY(-5px) scale(1.03)";

});

primaryBtn.addEventListener("mouseleave", () => {

    primaryBtn.style.transform = "translateY(0)";

});

// ==========================================
// Welcome Message
// ==========================================

window.addEventListener("load", () => {

    console.log("🎓 Welcome to EduNova LMS");

});