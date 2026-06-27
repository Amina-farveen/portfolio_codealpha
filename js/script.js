// ============================================
// CodeAlpha — Task 3: Portfolio Site
// script.js
// ============================================

// ===== NAVBAR: sticky background on scroll =====
var navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  updateActiveNav();
});

// ===== HAMBURGER MENU (mobile) =====
var hamburger  = document.getElementById("hamburger");
var navLinks   = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close menu when a nav link is clicked
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// ===== ACTIVE NAV LINK on scroll =====
var sections = ["about", "skills", "projects", "contact"];

function updateActiveNav() {
  var scrollPos = window.scrollY + 120;
  sections.forEach(function (id) {
    var section = document.getElementById(id);
    if (!section) return;
    var top    = section.offsetTop;
    var bottom = top + section.offsetHeight;
    var link   = document.querySelector('.nav-link[href="#' + id + '"]');
    if (scrollPos >= top && scrollPos < bottom) {
      document.querySelectorAll(".nav-link").forEach(function (l) { l.classList.remove("active"); });
      if (link) link.classList.add("active");
    }
  });
}

// ===== SMOOTH SCROLL for nav links =====
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    var target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
var animatedSections = document.querySelectorAll(".section");

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // Animate skill bars when skills section becomes visible
      if (entry.target.id === "skills") {
        animateSkillBars();
      }
    }
  });
}, { threshold: 0.15 });

animatedSections.forEach(function (section) {
  observer.observe(section);
});

// ===== SKILL BAR ANIMATION =====
function animateSkillBars() {
  document.querySelectorAll(".skill-fill").forEach(function (bar) {
    bar.style.width = bar.style.getPropertyValue("--pct") ||
                      getComputedStyle(bar).getPropertyValue("--pct");
    // Fallback: read from inline style "--pct"
    var pct = bar.style.cssText.match(/--pct:\s*([\d.]+%)/);
    if (pct) bar.style.width = pct[1];
  });
}

// ===== CONTACT FORM =====
function sendMessage() {
  var name  = document.getElementById("fname").value.trim();
  var email = document.getElementById("femail").value.trim();
  var msg   = document.getElementById("fmsg").value.trim();

  if (!name || !email || !msg) {
    alert("Please fill in all fields before sending.");
    return;
  }

  // Simple email format check
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Show success message
  document.getElementById("formSuccess").style.display = "block";
  document.getElementById("sendBtn").disabled = true;
  document.getElementById("sendBtn").textContent = "Sent ✓";
  document.getElementById("sendBtn").style.opacity = "0.6";

  // Clear fields
  document.getElementById("fname").value  = "";
  document.getElementById("femail").value = "";
  document.getElementById("fmsg").value   = "";
}

// ===== TYPED EFFECT on hero title =====
var titles   = ["Frontend Developer.", "UI/UX Enthusiast.", "JavaScript Lover.", "Creative Coder."];
var titleIdx = 0;
var charIdx  = 0;
var deleting = false;
var heroRole = document.querySelector(".hero-title");

// We'll update only the role part (second line of title)
// Find a span for it or use a separate element
var roleSpan = document.createElement("span");
roleSpan.id  = "typed-role";
if (heroRole) {
  var br = heroRole.querySelector("br");
  if (br && br.nextSibling) {
    br.nextSibling.textContent = "";
    br.parentNode.insertBefore(roleSpan, br.nextSibling);
  }
}

function typeEffect() {
  var current = titles[titleIdx];
  if (deleting) {
    charIdx--;
    roleSpan.textContent = current.substring(0, charIdx);
  } else {
    charIdx++;
    roleSpan.textContent = current.substring(0, charIdx);
  }

  var speed = deleting ? 60 : 100;

  if (!deleting && charIdx === current.length) {
    speed = 1800; // pause at end
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting  = false;
    titleIdx  = (titleIdx + 1) % titles.length;
    speed     = 400;
  }

  setTimeout(typeEffect, speed);
}

// Start typed effect after short delay
setTimeout(typeEffect, 1000);
