/* ==========================================
   EduNova Main JavaScript
========================================== */

// ===============================
// Splash Screen
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 3000);

});

// ===============================
// Sticky Navbar
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".stat-box h2");

let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    const stats = document.querySelector(".stats");

    if (!stats) return;

    const position = stats.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const text = counter.innerText;

            const target = parseInt(text);

            let count = 0;

            const speed = target / 80;

            const update = () => {

                if (count < target) {

                    count += speed;

                    counter.innerText = Math.floor(count) + "+";

                    requestAnimationFrame(update);

                } else {

                    if (text.includes("/")) {

                        counter.innerText = text;

                    } else if (text.includes("+")) {

                        counter.innerText = target + "+";

                    } else {

                        counter.innerText = target;

                    }

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", startCounters);

// ===============================
// Fade Animation
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(".card,.resource,.price-card,.ai-box,.contact-box,.stat-box").forEach(item => {

    observer.observe(item);

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:25px;
bottom:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#4F46E5;
color:#fff;
font-size:20px;
cursor:pointer;
display:none;
z-index:999;
transition:.3s;
box-shadow:0 10px 25px rgba(79,70,229,.4);
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// ===============================
// Mouse Glow Effect
// ===============================



// ===============================
// Button Ripple Effect
// ===============================

document.querySelectorAll("button,.primary-btn,.secondary-btn").forEach(btn => {

    btn.addEventListener("click", function(e){

        const ripple=document.createElement("span");

        const rect=this.getBoundingClientRect();

        const size=Math.max(rect.width,rect.height);

        ripple.style.width=size+"px";
        ripple.style.height=size+"px";

        ripple.style.left=e.clientX-rect.left-size/2+"px";
        ripple.style.top=e.clientY-rect.top-size/2+"px";

        ripple.style.position="absolute";
        ripple.style.background="rgba(255,255,255,.4)";
        ripple.style.borderRadius="50%";
        ripple.style.transform="scale(0)";
        ripple.style.animation="ripple .6s linear";
        ripple.style.pointerEvents="none";

        this.style.position="relative";
        this.style.overflow="hidden";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

// Ripple Animation

const style=document.createElement("style");

style.innerHTML=`

@keyframes ripple{

from{

transform:scale(0);

opacity:1;

}

to{

transform:scale(4);

opacity:0;

}

}

.active{

color:#06B6D4 !important;

}

`;

document.head.appendChild(style);