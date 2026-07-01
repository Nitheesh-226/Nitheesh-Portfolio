/* ===========================================================
   LOADER
=========================================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});


/* ===========================================================
   TYPING EFFECT
=========================================================== */

const words = [

    "Embedded Systems Engineer",

    "PCB Designer",

    "Firmware Developer",

    "IoT Developer",

    "ATSAMD Developer",

    "Electronics Engineer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.querySelector(".typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typing.textContent = currentWord.substring(0, charIndex);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)

                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


/* ===========================================================
   FLOATING PARTICLES
=========================================================== */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 45; i++) {

    let circle = document.createElement("div");

    circle.classList.add("circle");

    let size = Math.random() * 10 + 4;

    circle.style.width = size + "px";

    circle.style.height = size + "px";

    circle.style.left = Math.random() * 100 + "%";

    circle.style.animationDuration = Math.random() * 15 + 8 + "s";

    circle.style.animationDelay = Math.random() * 5 + "s";

    particleContainer.appendChild(circle);

}


/* ===========================================================
   DARK MODE
=========================================================== */

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

    else {

        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});


/* ===========================================================
   BACK TO TOP BUTTON
=========================================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ===========================================================
   NAVBAR SHADOW
=========================================================== */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.boxShadow = "0 10px 25px rgba(0,0,0,.3)";

    }

    else {

        nav.style.boxShadow = "none";

    }

});


/* ===========================================================
   SCROLL REVEAL
=========================================================== */

const revealElements = document.querySelectorAll("section");

function revealSections() {

    const trigger = window.innerHeight - 120;

    revealElements.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < trigger) {

            section.classList.add("fade");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


/* ===========================================================
   SMOOTH NAVIGATION
=========================================================== */

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});


/* ===========================================================
   PROJECT CARD ANIMATION
=========================================================== */

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});


/* ===========================================================
   SKILL CARD ANIMATION
=========================================================== */

const skills = document.querySelectorAll(".skill-card");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "translateY(-10px)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "translateY(0px)";

    });

});


/* ===========================================================
   CONSOLE MESSAGE
=========================================================== */

console.log("Portfolio Successfully Loaded");