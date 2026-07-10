function toggleNav() {
  const navToggle = document.getElementById("nav-toggle");
  navToggle.classList.toggle("active");

  const nav = document.getElementById("nav");
  nav.classList.toggle("active");

  const hamburger = document.getElementById("btn-hamburger");
  hamburger.classList.toggle("active");

  const hamburgerClose = document.getElementById("btn-hamburger-close");
  hamburgerClose.classList.toggle("active");
}
