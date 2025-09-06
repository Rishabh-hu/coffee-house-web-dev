// script.js

// ========== MOBILE MENU ==========
const menuOpen = document.getElementById("menu-open-button");
const menuClose = document.getElementById("menu-close-button");
const navMenu = document.querySelector(".nav-menu");

menuOpen.addEventListener("click", () => {
  navMenu.classList.add("active");
  menuOpen.style.display = "none";
});

menuClose.addEventListener("click", () => {
  navMenu.classList.remove("active");
  menuOpen.style.display = "inline-block";
});

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      navMenu.classList.remove("active");
      menuOpen.style.display = "inline-block";
    }
  });
});

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerText = "↑";
scrollTopBtn.id = "scrollTopBtn";
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

// ========== DARK / LIGHT MODE TOGGLE ==========
const modeToggle = document.createElement("button");
modeToggle.innerText = "🌙";
modeToggle.id = "modeToggle";
document.body.appendChild(modeToggle);

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  modeToggle.innerText = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// ========== STICKY HEADER ==========
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("sticky", window.scrollY > 80);
});

// ========== SIMPLE TESTIMONIAL SLIDER ==========
const testimonials = document.querySelectorAll(".testimonial");
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.style.display = i === index ? "block" : "none";
  });
}

// Optional: If you have testimonials, rotate them
if (testimonials.length > 0) {
  showTestimonial(currentTestimonial);
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 5000);
}
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const form = this;
  const data = new FormData(form);
  fetch(form.action, {
    method: "POST",
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      alert("Thanks for your message! We'll get back to you soon.");
      form.reset();
    } else {
      alert("Oops! Something went wrong.");
    }
  });
});
// 