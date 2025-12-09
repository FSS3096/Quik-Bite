// ========== SMOOTH SCROLL BEHAVIOR ==========
document.documentElement.style.scrollBehavior = 'smooth';

// ========== INITIALIZATION ==========
window.addEventListener('DOMContentLoaded', () => {
  initHeaderAnimation();
  initTestimonials();
  initFlashDeals();
  updateCartCount();
  initCategoryFiltering();
  initFilterButtons();
  attachAddToCartListeners();
});

// ========== HEADER LOGO PULSE ANIMATION ==========
function initHeaderAnimation() {
  const logo = document.querySelector('.header img');
  if (logo) {
    logo.style.transform = "scale(1.2)";
    setTimeout(() => {
      logo.style.transition = "transform 0.8s cubic-bezier(.68,-0.1,.85,1.2)";
      logo.style.transform = "scale(1)";
    }, 200);
  }
}

// ========== NAVBAR LINK RIPPLE EFFECT ==========
document.querySelectorAll('.header ul li a').forEach(link => {
  link.addEventListener('mousedown', function() {
    this.style.background = "#FFD9A0";
    setTimeout(() => { this.style.background = ""; }, 180);
  });
});

// ========== SEARCH BOX PLACEHOLDER SUGGESTION ==========
const searchInput = document.getElementById('mainSearch');
if (searchInput) {
  searchInput.addEventListener('focus', function() {
    this.setAttribute('placeholder', 'Hungry? Try "Paneer", "Pizza", "Apple"...');
  });
  searchInput.addEventListener('blur', function() {
    this.setAttribute('placeholder', 'Search for Restaurant, Item or more');
  });
}

// ========== GENERIC MODAL LOGIC ==========
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("active");
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("active");
  }
}

// ========== MODAL CLOSE BUTTON HANDLERS ==========
const closeButtons = [
  { btn: 'closeLoginBtn', modal: 'loginModal' },
  { btn: 'closeSignupBtn', modal: 'signupModal' },
  { btn: 'closeCorporateBtn', modal: 'corporateModal' },
  { btn: 'closePartnerBtn', modal: 'partnerModal' },
  { btn: 'closeCartBtn', modal: 'cartModal' }
];

closeButtons.forEach(({ btn, modal }) => {
  const element = document.getElementById(btn);
  if (element) {
    element.addEventListener("click", function() {
      closeModal(modal);
    });
  }
});

// ========== CLOSE MODAL ON BACKGROUND CLICK ==========
const allModals = ['loginModal', 'signupModal', 'corporateModal', 'partnerModal', 'cartModal'];
allModals.forEach(modalId => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.addEventListener("click", function(e) {
      if (e.target === this) {
        closeModal(modalId);
      }
    });
  }
});

// ========== OPEN MODALS ON NAVBAR CLICK ==========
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

// ========== LOGIN FORM VALIDATION ==========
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
      document.getElementById("email").value = "";
      document.getElementById("password").value = "";
    }, 1200);
  } else {
    msg.style.color = "#d62407";
    msg.textContent = "Invalid email or password. Try: demo@quikbite.com / quikbite123";
  }
});

// ========== SIGNUP FORM VALIDATION ==========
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

  if (password.length < 6) {
    msg.textContent = "Password must be at least 6 characters.";
    msg.style.color = "#d62407";
    return;
  }

  msg.style.color = "#2e7d32";
  msg.textContent = "Signup successful! You can now log in.";
  setTimeout(() => {
    document.getElementById("signupName").value = "";
    document.getElementById("signupEmail").value = "";
    document.getElementById("signupPassword").value = "";
    closeModal("signupModal");
    openModal("loginModal");
  }, 1400);
});

// ========== MODAL-TO-MODAL NAVIGATION ==========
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

// ========== FLASH DEALS CAROUSEL ==========
function initFlashDeals() {
  let dealIndex = 0;
  const dealBanners = document.querySelectorAll('.flash-deals .banner');
  
  if (dealBanners.length > 1) {
    setInterval(() => {
      dealBanners.forEach(b => b.classList.remove('active'));
      dealBanners[dealIndex].classList.add('active');
      dealIndex = (dealIndex + 1) % dealBanners.length;
    }, 2700);
  } else if (dealBanners.length === 1) {
    dealBanners[0].classList.add('active');
  }
}

// ========== FILTER BUTTONS (CUISINES, RATINGS, ETC) ==========
function initFilterButtons() {
  const filterButtons = document.querySelectorAll('.filters .filter-options button');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterType = this.textContent.trim();
      console.log("Filter applied:", filterType);
      
      // Implementation for different filter types
      applyFilterType(filterType);
    });
  });
}

// Apply different filter types
function applyFilterType(filterType) {
  const allCards = document.querySelectorAll('.featured-card');
  
  allCards.forEach(card => {
    let shouldShow = true;
    
    switch(filterType) {
      case 'Vegetarian':
        // Add vegetarian attribute to cards if needed
        // For now, show all as demo
        shouldShow = true;
        break;
      case 'Best Ratings':
        // Filter by rating (4.5 and above)
        const rating = parseFloat(card.querySelector('span').textContent);
        shouldShow = rating >= 4.5;
        break;
      case 'Above 30% Off':
        // Filter by discount
        shouldShow = true; // Demo
        break;
      case 'Fast Delivery':
        // Filter by delivery time (under 25 minutes)
        const deliveryText = card.querySelectorAll('span')[1].textContent;
        const mins = parseInt(deliveryText.match(/\d+/)[0]);
        shouldShow = mins <= 25;
        break;
      case 'Cuisine':
        shouldShow = true; // Demo
        break;
      default:
        shouldShow = true;
    }
    
    if (shouldShow) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// ========== CATEGORIES SCROLL EFFECT ==========
const categories = document.querySelector('.categories .category-list');
if (categories) {
  categories.addEventListener('wheel', function(e) {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
      categories.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  });
}

// ========== FEATURED CARDS HOVER ANIMATION ==========
document.querySelectorAll('.featured-list .featured-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    if (!this.classList.contains('hidden')) {
      this.style.boxShadow = "0 4px 24px rgba(252,128,25,0.17)";
      this.style.transform = "translateY(-4px) scale(1.03)";
    }
  });
  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = "";
    this.style.transform = "";
  });
});

// ========== APP DOWNLOAD BOUNCE EFFECT ==========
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

// ========== SCROLL ANIMATION ON HERO SECTION ==========
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.opacity = Math.max(0.7, 1 - window.scrollY / 500);
  }
});

// ========== TESTIMONIALS SLIDE IN ANIMATION ==========
function initTestimonials() {
  const testimonialList = document.querySelector('.testimonials .testimonial-list');
  if (testimonialList) {
    testimonialList.style.opacity = 0.6;
    testimonialList.style.transform = "translateY(40px)";
    
    window.addEventListener('scroll', function() {
      if (window.scrollY + window.innerHeight > testimonialList.offsetTop + 100) {
        testimonialList.style.opacity = 1;
        testimonialList.style.transform = "translateY(0)";
      }
    });
  }
}

// ========== CATEGORY FILTERING FEATURE ==========

let currentCategoryFilter = null;

function initCategoryFiltering() {
  const categoryCards = document.querySelectorAll('.category-card');
  
  categoryCards.forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      
      const category = this.getAttribute('data-category');
      
      console.log("Category clicked:", category); // Debug
      
      // Toggle filter
      if (currentCategoryFilter === category) {
        clearCategoryFilter();
      } else {
        filterByCategory(category);
      }
    });
  });

  // Clear filter button
  const clearBtn = document.getElementById('clearFilterBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function(e) {
      e.preventDefault();
      clearCategoryFilter();
    });
  }
}

// Filter featured items by category
function filterByCategory(category) {
  console.log("Filtering by category:", category); // Debug
  
  currentCategoryFilter = category;
  
  const allCards = document.querySelectorAll('.featured-card');
  const clearBtn = document.getElementById('clearFilterBtn');
  let visibleCount = 0;

  allCards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    
    if (cardCategory === category) {
      card.classList.remove('hidden');
      card.style.display = '';
      visibleCount++;
    } else {
      card.classList.add('hidden');
      card.style.display = 'none';
    }
  });

  console.log("Visible count:", visibleCount); // Debug

  // Update category card highlight
  document.querySelectorAll('.category-card').forEach(c => {
    if (c.getAttribute('data-category') === category) {
      c.classList.add('active');
    } else {
      c.classList.remove('active');
    }
  });

  // Show clear filter button
  if (clearBtn) {
    clearBtn.style.display = 'inline-block';
  }
  
  if (visibleCount === 0) {
    showNoResults();
  } else {
    removeNoResults();
  }

  // Scroll to featured section
  scrollToFeatured();
}

// Clear filter and show all items
function clearCategoryFilter() {
  console.log("Clearing filter"); // Debug
  
  currentCategoryFilter = null;
  
  const allCards = document.querySelectorAll('.featured-card');
  const clearBtn = document.getElementById('clearFilterBtn');

  allCards.forEach(card => {
    card.classList.remove('hidden');
    card.style.display = '';
  });

  // Remove highlight from all category cards
  document.querySelectorAll('.category-card').forEach(c => {
    c.classList.remove('active');
  });

  // Hide clear button
  if (clearBtn) {
    clearBtn.style.display = 'none';
  }
  
  removeNoResults();
}

// Show "no results" message
function showNoResults() {
  const featuredList = document.getElementById('featuredList');
  
  if (!featuredList) return;
  
  removeNoResults();
  
  const noResults = document.createElement('div');
  noResults.className = 'no-results';
  noResults.id = 'noResultsMsg';
  noResults.textContent = `Sorry, no items found in this category. Please try another one!`;
  
  featuredList.appendChild(noResults);
}

// Remove "no results" message
function removeNoResults() {
  const noResults = document.getElementById('noResultsMsg');
  if (noResults) {
    noResults.remove();
  }
}

// Scroll to featured section smoothly
function scrollToFeatured() {
  const featuredSection = document.querySelector('.featured');
  if (featuredSection) {
    setTimeout(() => {
      featuredSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }
}

// ========== ADD TO CART FEATURE ==========

let cart = [];

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!cartItems) return;

  cartItems.innerHTML = "";
  
  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartTotalEl.textContent = "";
    if (checkoutBtn) {
      checkoutBtn.style.display = "none";
    }
    return;
  }

  cartEmpty.style.display = "none";
  let total = 0;

  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <b>${item.name}</b><br>
        ₹${item.price.toLocaleString('en-IN')} × ${item.qty} = ₹${(item.price * item.qty).toLocaleString('en-IN')}
      </div>
      <button class="cart-remove-btn" data-idx="${idx}">Remove</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotalEl.textContent = `Total: ₹${total.toLocaleString('en-IN')}`;
  if (checkoutBtn) {
    checkoutBtn.style.display = "block";
  }
}

function attachAddToCartListeners() {
  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const card = this.closest(".featured-card");
      
      if (!card) return;

      const name = card.getAttribute("data-name");
      const price = parseInt(card.getAttribute("data-price"), 10);
      const img = card.getAttribute("data-img");

      let found = cart.find(item => item.name === name);
      
      if (found) {
        found.qty += 1;
      } else {
        cart.push({ name, price, img, qty: 1 });
      }

      updateCartCount();
      
      // Visual feedback
      this.textContent = "Added ✓";
      this.style.background = "linear-gradient(90deg, #20c997 0%, #28a745 100%)";
      setTimeout(() => {
        this.textContent = "Add to Cart";
        this.style.background = "";
      }, 1500);
    });
  });
}

// Open Cart Modal
document.getElementById("openCartBtn")?.addEventListener("click", (e) => {
  e.preventDefault();
  renderCart();
  openModal("cartModal");
});

// Remove item from cart
document.getElementById("cartItems")?.addEventListener("click", function(e) {
  if (e.target.classList.contains('cart-remove-btn')) {
    const idx = parseInt(e.target.getAttribute("data-idx"), 10);
    
    if (!isNaN(idx) && idx >= 0 && idx < cart.length) {
      cart.splice(idx, 1);
      renderCart();
      updateCartCount();
    }
  }
});

// Handle checkout
document.getElementById("checkoutBtn")?.addEventListener("click", function() {
  if (cart.length === 0) return;
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  alert(`Checkout for ₹${total.toLocaleString('en-IN')} - Demo Only\n\nThis feature is not yet implemented.`);
  
  closeModal("cartModal");
  cart = [];
  updateCartCount();
  renderCart();
});
