const navbar = document.getElementById("navbar");
const heroOverlay = document.getElementById("heroOverlay");

window.addEventListener("scroll", function () {
  const scrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;

  // Change navbar background after scrolling
  if (scrollPosition > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Fade background image to black as you scroll
  const fadeProgress = Math.min(scrollPosition / windowHeight, 1);
  heroOverlay.style.opacity = fadeProgress;
});

// Add burger menu functionality
const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

if (burger) {
  burger.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });

  // Close menu when clicking a link
  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}
