
// ==========================
// Mobile Navigation Toggle
// ==========================
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("hidden");
  navMenu.classList.toggle("flex");
  navMenu.classList.toggle("flex-col");
  navMenu.classList.toggle("absolute");
  navMenu.classList.toggle("right-4");
  navMenu.classList.toggle("top-16");
  navMenu.classList.toggle("bg-white");
  navMenu.classList.toggle("p-4");
  navMenu.classList.toggle("shadow-lg");
});

// ==========================
// Contact Form (Demo Only)
// ==========================
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.classList.remove("hidden");
  setTimeout(() => statusEl.classList.add("hidden"), 3000);
  form.reset();
});

// ==========================
// Footer Year
// ==========================
document.getElementById("year").textContent = new Date().getFullYear();

// ==========================
// Scroll Reveal Animation
// ==========================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  reveals.forEach((el) => {
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
