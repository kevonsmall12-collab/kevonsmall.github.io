// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar").querySelector("ul");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.classList.toggle("open");
});

// Animate hamburger icon
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
});

// Close menu when clicking a link
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuToggle.classList.remove("open");
  });
});
// =====================
// Image Slideshow Logic (Auto-pause + Fade)
// =====================

let slideIndex = 1;
let slideTimer;
const sliderElement = document.getElementById("slider");

showSlides(slideIndex);
startAutoSlide();

// Next/previous controls
function changeSlide(n) {
  showSlides((slideIndex += n));
  resetAutoSlide();
}

// Thumbnail/dot controls
function currentSlide(n) {
  showSlides((slideIndex = n));
  resetAutoSlide();
}

function showSlides(n) {
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active-dot", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active-dot";
}

function startAutoSlide() {
  slideTimer = setInterval(() => {
    changeSlide(1);
  }, 5000);
}

function stopAutoSlide() {
  clearInterval(slideTimer);
}

function resetAutoSlide() {
  stopAutoSlide();
  startAutoSlide();
}

// Pause on hover
sliderElement.addEventListener("mouseenter", stopAutoSlide);
sliderElement.addEventListener("mouseleave", startAutoSlide);
