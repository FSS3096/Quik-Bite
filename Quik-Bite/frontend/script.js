// ---------- HEADER LOGO PULSE ANIMATION ----------
window.addEventListener('DOMContentLoaded', () => {
  const logo = document.querySelector('.header img');
  if (logo) {
    logo.style.transform = "scale(1.2)";
    setTimeout(() => {
      logo.style.transition = "transform 0.8s cubic-bezier(.68,-0.1,.85,1.2)";
      logo.style.transform = "scale(1)";
    }, 200);
  }
  // Init testimonials fade-in + flash deals
  if (testimonialList) {
    testimonialList.style.opacity = 0.6;
    testimonialList.style.transform = "translateY(40px)";
  }
  document.querySelectorAll('.flash-deals .banner')[0]?.classList.add('active');
});

// ---------- NAVBAR LINK RIPPLE EFFECT ----------
document.querySelectorAll('.header ul li a').forEach(link => {
  link.addEventListener('mousedown', function() {
    this.style.background = "#FFD9A0";
    setTimeout(() => { this.style.background = ""; }, 180);
  });
});

// ---------- SEARCH BOX PLACEHOLDER SUGGESTION ----------
const searchInput = document.getElementById('mainSearch');
if (searchInput) {
  searchInput.addEventListener('focus', function() {
    this.setAttribute('placeholder', 'Hungry? Try “Paneer”, “Pizza”, “Apple”...');
  });
  searchInput.addEventListener('blur', function() {
    this.setAttribute('placeholder', 'Search for Restaurant, Item or more');
  });
}

// ---------- GENERIC MODAL LOGIC ----------
function openModal(id) {
  document.getElementById(id)?.classList.add("active");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("active");
}
// Modal close X logic for all modals
document.getElementById("closeLoginBtn")?.addEventListener("click", function() {
  closeModal("loginModal");
});
document.getElementById("closeSignupBtn")?.addEventListener("click", function() {
  closeModal("signupModal");
});
document.getElementById("closeCorporateBtn")?.addEventListener("click", function() {
  closeModal("corporateModal");
});
document.getElementById("closePartnerBtn")?.addEventListener("click", function() {
  closeModal("partnerModal");
});

// Close modal when clicking outside modal card (all modals)
["loginModal", "signupModal", "corporateModal", "partnerModal"].forEach(modalId => {
  document.getElementById(modalId)?.addEventListener("click", function(e) {
    if (e.target === this) {
      closeModal(modalId);
    }
  });
});

// ---------- OPEN MODALS ON NAVBAR CLICK ----------
document.getElementById("openLoginBtn")?.addEventListener("click", function(e) {
  e.preventDefault();
  openModal("loginModal");
});
document.getElementById("openSignupBtn")?.addEventListener("click", function(e) {
  e.preventDefault();
  openModal("signupModal");
});
document.getElementById("openCorporateBtn")?.addEventListener("click", function(e) {
  e.preventDefault();
  openModal("corporateModal");
});
document.getElementById("openPartnerBtn")?.addEventListener("click", function(e) {
  e.preventDefault();
  openModal("partnerModal");
});

// ---------- LOGIN FORM VALIDATION ----------
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("loginMsg");

  if (!email || !password) {
    msg.textContent = "Please enter both email and password.";
    msg.style.color = "#d62407";
    return;
  }

  if (email === "demo@quikbite.com" && password === "quikbite123") {
    msg.style.color = "#2e7d32";
    msg.textContent = "Login successful! Redirecting...";
    setTimeout(() => {
      closeModal("loginModal");
      // window.location.href = "profile.html"; // Uncomment when profile page exists
    }, 1200);
  } else {
    msg.style.color = "#d62407";
    msg.textContent = "Invalid email or password.";
  }
});

// ---------- SIGNUP FORM VALIDATION ----------
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const msg = document.getElementById("signupMsg");

  if (!name || !email || !password) {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "#d62407";
    return;
  }
  // Add more validations as desired, like password length, email format

  // Simulate signup success
  msg.style.color = "#2e7d32";
  msg.textContent = "Signup successful! You can now log in.";
  setTimeout(() => {
    closeModal("signupModal");
    openModal("loginModal");
  }, 1400);
});

// ---------- MODAL-TO-MODAL NAVIGATION ----------
document.getElementById("openSignupBtn2")?.addEventListener("click", function(e) {
  e.preventDefault();
  closeModal("loginModal");
  openModal("signupModal");
});
document.getElementById("openLoginBtn2")?.addEventListener("click", function(e) {
  e.preventDefault();
  closeModal("signupModal");
  openModal("loginModal");
});

// ---------- FLASH DEALS CAROUSEL ----------
let dealIndex = 0;
const dealBanners = document.querySelectorAll('.flash-deals .banner');
if (dealBanners.length > 1) {
  setInterval(() => {
    dealBanners.forEach(b => b.classList.remove('active'));
    dealBanners[dealIndex].classList.add('active');
    dealIndex = (dealIndex + 1) % dealBanners.length;
  }, 2700);
}

// ---------- FILTERS BUTTON HIGHLIGHT ----------
document.querySelectorAll('.filters .filter-options button').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filters .filter-options button').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    // Implement filtering logic here if needed
  });
});

// ---------- CATEGORIES SCROLL EFFECT ----------
const categories = document.querySelector('.categories .category-list');
if (categories) {
  categories.addEventListener('wheel', function(e) {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
      categories.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  });
}

// ---------- FEATURED CARDS HOVER ANIMATION ----------
document.querySelectorAll('.featured-list .featured-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = "0 4px 24px rgba(252,128,25,0.17)";
    this.style.transform = "translateY(-4px) scale(1.03)";
  });
  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = "";
    this.style.transform = "";
  });
});

// ---------- APP DOWNLOAD BOUNCE EFFECT ----------
document.querySelectorAll('.app-download .cta-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = "scale(1.07)";
    this.style.boxShadow = "0 2px 9px rgba(252,128,25,0.13)";
  });
  btn.addEventListener('mouseleave', function() {
    this.style.transform = "";
    this.style.boxShadow = "";
  });
});

// ---------- SCROLL ANIMATION ON HERO SECTION ----------
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.opacity = Math.max(0.7, 1 - window.scrollY / 500);
  }
});

// ---------- TESTIMONIALS SLIDE IN ANIMATION ----------
const testimonialList = document.querySelector('.testimonials .testimonial-list');
if (testimonialList) {
  window.addEventListener('scroll', function() {
    if (window.scrollY + window.innerHeight > testimonialList.offsetTop + 100) {
      testimonialList.style.opacity = 1;
      testimonialList.style.transform = "translateY(0)";
    }
  });
}

