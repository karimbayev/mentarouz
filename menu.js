// Mobile menu toggle
const navMain = document.getElementById("navMain");

// Create hamburger button dynamically
const menuToggle = document.createElement("div");
menuToggle.classList.add("menu-toggle");
menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
navMain.parentNode.insertBefore(menuToggle, navMain);

// Clone main-nav for mobile
const mobileNav = navMain.cloneNode(true);
mobileNav.classList.add("mobile");
navMain.parentNode.appendChild(mobileNav);

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("show");
});

// Close menu on link click (mobile)
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("show");
  });
});

/* ===== End of menu.js ===== */