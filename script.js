
/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});


/* =========================
   HAMBURGER MENU
========================= */

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


/* =========================
   DARK MODE TOGGLE
========================= */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }

});


/* =========================
   TYPING ANIMATION
========================= */

const words = [
  "a Web Developer",
  "a UI Designer",
  "a Frontend Developer",
  "a Coder"
];

let i = 0;
let j = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

  let currentWord = words[i];

  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, j++);
  } else {
    typingText.textContent = currentWord.substring(0, j--);
  }

  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 80 : 120);
}

typeEffect();


/* =========================
   SCROLL ANIMATION
========================= */

const hiddenElements = document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {

  hiddenElements.forEach((el) => {

    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }

  });

});


/* =========================
   SCROLL PROGRESS BAR
========================= */

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  const progress = (scrollTop / scrollHeight) * 100;

  progressBar.style.width = progress + "%";

});


/* =========================
   ACTIVE NAV LINK (SCROLL SPY)
========================= */

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop - 150;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  links.forEach((link) => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }

  });

});