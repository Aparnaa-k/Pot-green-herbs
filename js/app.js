document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  let cart = JSON.parse(localStorage.getItem("pot_green_cart")) || [];
  let currentCategory = "all";
  let currentDayFilter = "all";
  let searchQuery = "";
  let currentSort = "featured";
  let activeModalProduct = null;

  // --- ELEMENT REFERENCES ---
  const mainHeader = document.getElementById("main-header");
  
  // Cart elements
  const cartBtn = document.getElementById("cart-btn");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartBody = document.getElementById("cart-body");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartTotal = document.getElementById("cart-total");
  const cartCountBadge = document.getElementById("cart-count-badge");
  
  // Checkout elements
  const checkoutBtn = document.getElementById("checkout-btn");
  const checkoutOverlay = document.getElementById("checkout-overlay");
  const checkoutCloseBtn = document.getElementById("checkout-close-btn");
  const checkoutForm = document.getElementById("checkout-form");
  const checkoutBtnTotal = document.getElementById("checkout-btn-total");
  const placeOrderBtn = document.getElementById("place-order-btn");
  const successOverlay = document.getElementById("success-overlay");
  const successHomeBtn = document.getElementById("success-home-btn");
  const paymentCards = document.querySelectorAll(".payment-option-card");
  
  // Search & Filter
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const categoryFilterList = document.getElementById("category-filter-list");
  const dayFilterList = document.getElementById("day-filter-list");
  const productsCatalogGrid = document.getElementById("products-catalog-grid");
  const resultsCount = document.getElementById("results-count");
  
  // Daily Alignment elements
  const dailyDayName = document.getElementById("daily-day-name");
  const dailyPlanetConnect = document.getElementById("daily-planet-connect");
  const dailyRecommendText = document.getElementById("daily-recommend-text");
  const dailyRecommendProduct = document.getElementById("daily-recommend-product");
  
  // Modal elements
  const productModal = document.getElementById("product-modal");
  const modalContainer = document.getElementById("modal-content-container");
  const toastContainer = document.getElementById("toast-container");

  // --- INITIALIZATION ---
  initHeaderScroll();
  initDailyAlignment();
  renderCategoryFilter();
  renderCatalog();
  updateCartUI();

  // --- EVENT LISTENERS ---
  
  // Cart toggle
  cartBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", (e) => {
    if (e.target === cartOverlay) closeCart();
  });
  
  // Checkout toggle
  checkoutBtn.addEventListener("click", openCheckout);
  checkoutCloseBtn.addEventListener("click", closeCheckout);
  checkoutOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutOverlay) closeCheckout();
  });
  
  // Checkout payment option cards
  paymentCards.forEach(card => {
    card.addEventListener("click", () => {
      paymentCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector("input[type='radio']");
      if (radio) radio.checked = true;
    });
  });
  
  // Place order
  placeOrderBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (checkoutForm.checkValidity()) {
      openOrderSuccess();
    } else {
      checkoutForm.reportValidity();
    }
  });
  
  // Success screen home button
  successHomeBtn.addEventListener("click", closeOrderSuccess);
  
  // Search bar
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderCatalog();
  });
  
  // Sort selector
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderCatalog();
  });
  
  // Day filters (planetary days)
  dayFilterList.querySelectorAll(".filter-item").forEach(item => {
    item.addEventListener("click", () => {
      dayFilterList.querySelectorAll(".filter-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      currentDayFilter = item.dataset.day;
      renderCatalog();
    });
  });
  
  // Modal overlay click
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) closeModal();
  });

  // --- HEADER SCROLL HANDLER ---
  function initHeaderScroll() {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        mainHeader.classList.add("scrolled");
      } else {
        mainHeader.classList.remove("scrolled");
      }
    });
  }

  // --- DAILY ALIGNMENT WIDGET ---
  function initDailyAlignment() {
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayIndex = new Date().getDay();
    const todayName = daysOfWeek[todayIndex];
    
    // Find the oil associated with today
    const matchingOil = products.find(p => p.planetaryData && p.planetaryData.day === todayName);
    
    if (matchingOil) {
      dailyDayName.textContent = todayName;
      dailyPlanetConnect.textContent = `${matchingOil.planetaryData.planet} Aligned`;
      
      let recommendationHTML = `Today is **${todayName}**, which is ruled by **${matchingOil.planetaryData.planet}**. `;
      recommendationHTML += `In alignment with ancient Vedic astrology, we suggest lubricating your body and mind with our cold-pressed **${matchingOil.name}**. `;
      recommendationHTML += `This blend is traditionally associated with the **${matchingOil.planetaryData.temple}** temple, **${matchingOil.planetaryData.grain}**, and **${matchingOil.planetaryData.flower}** elements. `;
      recommendationHTML += `It helps invoke energies of **${matchingOil.planetaryData.focus}**.`;
      
      dailyRecommendText.innerHTML = recommendationHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      
      dailyRecommendProduct.innerHTML = `
        <img src="${matchingOil.image}" alt="${matchingOil.name}" class="daily-rec-img">
        <div class="daily-rec-details">
          <h4>${matchingOil.name}</h4>
          <p>₹${matchingOil.price} / 100ml • Associated with ${matchingOil.planetaryData.planet}</p>
        </div>
        <div class="daily-actions">
          <button class="daily-btn-add" data-id="${matchingOil.id}">Add to Cart</button>
          <button class="daily-btn-details" data-id="${matchingOil.id}">Explore</button>
        </div>
      `;
      
      // Wire up daily recommendation action buttons
      dailyRecommendProduct.querySelector(".daily-btn-add").addEventListener("click", () => {
        addToCart(matchingOil.id);
      });
      dailyRecommendProduct.querySelector(".daily-btn-details").addEventListener("click", () => {
        openProductModal(matchingOil.id);
      });
    }
  }

  // --- CATALOG FILTERING & RENDERING ---
  function renderCategoryFilter() {
    categoryFilterList.innerHTML = "";
    
    categories.forEach(cat => {
      // Calculate how many items match this category
      let count = 0;
      if (cat.id === "all") {
        count = products.length;
      } else {
        count = products.filter(p => p.category === cat.id).length;
      }
      
      const li = document.createElement("li");
      li.className = `filter-item ${cat.id === currentCategory ? 'active' : ''}`;
      li.innerHTML = `<button>${cat.name} <span class="count">${count}</span></button>`;
      
      li.addEventListener("click", () => {
        categoryFilterList.querySelectorAll(".filter-item").forEach(item => item.classList.remove("active"));
        li.classList.add("active");
        currentCategory = cat.id;
        renderCatalog();
      });
      
      categoryFilterList.appendChild(li);
    });
  }

  function renderCatalog() {
    productsCatalogGrid.innerHTML = "";
    
    // Apply filters
    let filtered = products.filter(product => {
      // Category filter
      const categoryMatch = currentCategory === "all" || product.category === currentCategory;
      
      // Planetary day filter
      const dayMatch = currentDayFilter === "all" || (product.planetaryData && product.planetaryData.day === currentDayFilter);
      
      // Search matching (against name only)
      const searchMatch = !searchQuery || product.name.toLowerCase().includes(searchQuery);
        
      return categoryMatch && dayMatch && searchMatch;
    });
    
    // Apply sorting
    if (currentSort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    // "featured" default uses items raw list order
    
    // Always sort coming soon items to the end
    filtered.sort((a, b) => {
      if (a.isComingSoon === b.isComingSoon) return 0;
      return a.isComingSoon ? 1 : -1;
    });
    
    // Update toolbar text count
    resultsCount.textContent = `Found ${filtered.length} products`;
    
    if (filtered.length === 0) {
      productsCatalogGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0; opacity: 0.7;">
          <h3 class="brand-font" style="font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--primary-green);">No products found</h3>
          <p>Try resetting your planetary day or category filters.</p>
        </div>
      `;
      return;
    }
    
    // Draw cards
    filtered.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";
      
      // Badges
      let badgeHTML = "";
      if (product.isComingSoon) {
        badgeHTML = `<span class="product-badge coming-soon">Coming Soon</span>`;
      } else if (product.planetaryData) {
        // Highlight today's recommended oil in catalog too
        const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const todayName = daysOfWeek[new Date().getDay()];
        if (product.planetaryData.day === todayName) {
          badgeHTML = `<span class="product-badge day-rec">Today's Alignment</span>`;
        } else {
          badgeHTML = `<span class="product-badge">Navagraha Aligned</span>`;
        }
      }
      
      let planetaryLine = "";
      if (product.planetaryData) {
        planetaryLine = `<span class="product-card-planet">${product.planetaryData.day} • ${product.planetaryData.planet}</span>`;
      } else {
        planetaryLine = `<span class="product-card-planet" style="color: var(--charcoal-light); opacity: 0.5;">Organic Wellness</span>`;
      }
      
      // Custom card image or SVG fallback placeholder
      let imgHTML = "";
      if (product.image === "placeholder") {
        imgHTML = `
          <div style="width: 100%; height: 100%; background: var(--grey-bg); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center;">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" style="stroke: var(--primary-green); opacity: 0.5; margin-bottom: 1rem;">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            <span style="font-size: 0.85rem; font-weight: 500; text-transform: uppercase; color: var(--primary-green-light); letter-spacing: 0.05em;">${product.category.replace('-', ' ')}</span>
          </div>
        `;
      } else {
        imgHTML = `<img src="${product.image}" alt="${product.name}">`;
      }
      
      card.innerHTML = `
        ${badgeHTML}
        <div class="product-img-wrapper" id="p-img-${product.id}">
          ${imgHTML}
        </div>
        <div class="product-card-details">
          ${planetaryLine}
          <h3 class="product-card-title" id="p-title-${product.id}">${product.name}</h3>
          <p class="product-card-tagline">${product.tagline}</p>
          <div class="product-card-meta">
            <div class="product-card-rating">
              <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              <span>${product.rating}</span>
            </div>
            <span class="product-card-reviews">(${product.reviews} reviews)</span>
          </div>
          <div class="product-card-footer">
            ${product.isComingSoon ? '' : `<div class="product-card-price">₹${product.price} <span>/ 100ml</span></div>`}
            <button class="btn-card-add ${product.isComingSoon ? 'disabled' : ''}" data-id="${product.id}" aria-label="Add ${product.name} to cart">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      `;
      
      // Hook interactions
      card.querySelector(`#p-img-${product.id}`).addEventListener("click", () => openProductModal(product.id));
      card.querySelector(`#p-title-${product.id}`).addEventListener("click", () => openProductModal(product.id));
      
      const addBtn = card.querySelector(".btn-card-add");
      addBtn.addEventListener("click", () => {
        if (!product.isComingSoon) {
          addToCart(product.id);
        } else {
          showToast(`"${product.name}" is coming soon! Pre-orders open next week.`, "info");
        }
      });
      
      productsCatalogGrid.appendChild(card);
    });
  }

  // --- CART DRAW SYSTEM LOGIC ---
  function openCart() {
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden"; // disable scroll background
  }

  function closeCart() {
    cartOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }
    
    // Animate cart button
    cartBtn.style.transform = "scale(1.2)";
    setTimeout(() => cartBtn.style.transform = "", 300);
    
    updateCartUI();
    showToast(`Added "${product.name}" to cart!`);
  }
  
  function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCartUI();
  }
  
  function updateQty(productId, delta) {
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        removeFromCart(productId);
      } else {
        updateCartUI();
      }
    }
  }

  function updateCartUI() {
    localStorage.setItem("pot_green_cart", JSON.stringify(cart));
    
    // Update totals
    let totalItems = 0;
    let subtotal = 0;
    
    cartBody.innerHTML = "";
    
    if (cart.length === 0) {
      cartCountBadge.style.display = "none";
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = "0.5";
      checkoutBtn.style.cursor = "not-allowed";
      
      cartBody.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <h4>Your cart is empty</h4>
          <p>Explore our products and select items aligned to balance your energies today.</p>
        </div>
      `;
    } else {
      cartCountBadge.style.display = "flex";
      checkoutBtn.disabled = false;
      checkoutBtn.style.opacity = "1";
      checkoutBtn.style.cursor = "pointer";
      
      cart.forEach(item => {
        totalItems += item.quantity;
        subtotal += item.product.price * item.quantity;
        
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        
        let pLine = item.product.planetaryData ? item.product.planetaryData.planet : "Organic";
        
        itemDiv.innerHTML = `
          <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
          <div class="cart-item-details">
            <span class="cart-item-planet">${pLine} Aligned</span>
            <span class="cart-item-title">${item.product.name}</span>
            <span class="cart-item-price">₹${item.product.price}</span>
            <div class="cart-item-qty">
              <button class="qty-btn-minus" data-id="${item.product.id}">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn-plus" data-id="${item.product.id}">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.product.id}">✕</button>
        `;
        
        // Hooks
        itemDiv.querySelector(".qty-btn-minus").addEventListener("click", () => updateQty(item.product.id, -1));
        itemDiv.querySelector(".qty-btn-plus").addEventListener("click", () => updateQty(item.product.id, 1));
        itemDiv.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(item.product.id));
        
        cartBody.appendChild(itemDiv);
      });
    }
    
    cartCountBadge.textContent = totalItems;
    cartSubtotal.textContent = `₹${subtotal}.00`;
    cartTotal.textContent = `₹${subtotal}.00`;
    checkoutBtnTotal.textContent = `₹${subtotal}.00`;
  }

  // --- SECURED CHECKOUT PROCESS ---
  function openCheckout() {
    closeCart();
    checkoutOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCheckout() {
    checkoutOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function openOrderSuccess() {
    checkoutOverlay.classList.remove("open");
    successOverlay.classList.add("open");
    
    // Clear cart on success
    cart = [];
    updateCartUI();
  }

  function closeOrderSuccess() {
    successOverlay.classList.remove("open");
    document.body.style.overflow = "";
    window.location.hash = "#";
  }

  // --- PRODUCT MODAL MANAGER ---
  function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    activeModalProduct = product;
    
    let subline = product.planetaryData ? `Associated with ${product.planetaryData.planet}` : "Pure Herbal Remedy";
    let subtag = product.planetaryData ? product.planetaryData.planet : "Organic";
    
    // Generate tabs html
    let tabsButtonsHTML = `
      <button class="modal-tab-btn active" data-tab="botanical">Botanical</button>
    `;
    let tabsContentHTML = `
      <div class="modal-tab-content active" id="tab-botanical">
        <h4 style="margin-bottom: 0.5rem; color: var(--primary-green);">Core Benefits</h4>
        <ul style="margin-bottom: 1.25rem;">
          ${product.benefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <h4 style="margin-bottom: 0.5rem; color: var(--primary-green);">How to Use</h4>
        <p>${product.howToUse}</p>
      </div>
    `;
    
    if (product.planetaryData) {
      tabsButtonsHTML += `
        <button class="modal-tab-btn" data-tab="astrological">Astrology</button>
        <button class="modal-tab-btn" data-tab="temple">Temple Connection</button>
      `;
      
      const pd = product.planetaryData;
      tabsContentHTML += `
        <div class="modal-tab-content" id="tab-astrological">
          <div class="tab-grid-meta" style="margin-bottom: 1.5rem;">
            <div class="meta-item"><span class="meta-label">Planetary Body</span><span class="meta-val" style="color: ${pd.colorHex}; font-weight: 600;">${pd.planet} (${pd.day})</span></div>
            <div class="meta-item"><span class="meta-label">Associated Metal</span><span class="meta-val">${pd.metal}</span></div>
            <div class="meta-item"><span class="meta-label">Color</span><span class="meta-val">${pd.color}</span></div>
            <div class="meta-item"><span class="meta-label">Sacred Grain</span><span class="meta-val">${pd.grain}</span></div>
          </div>
          <h4 style="margin-bottom: 0.5rem; color: var(--primary-green);">Focus & Energy Alignment</h4>
          <p>${pd.focus}</p>
        </div>
        
        <div class="modal-tab-content" id="tab-temple">
          <h4 style="font-size: 1.2rem; color: var(--primary-green); margin-bottom: 0.75rem;">${pd.temple} (${pd.templeTamil})</h4>
          <p style="margin-bottom: 1.25rem;">
            This oil is traditionally aligned with the energy centers of the **${pd.temple}** located in Tamil Nadu. In Hindu lore, visiting this node or consuming/applying elements linked to it balances the celestial alignment of **${pd.planet}** in your planetary chart.
          </p>
          <div class="tab-grid-meta">
            <div class="meta-item"><span class="meta-label">Sacred Flower</span><span class="meta-val">${pd.flower}</span></div>
            <div class="meta-item"><span class="meta-label">Geographic Origin</span><span class="meta-val">Tamil Nadu, India</span></div>
          </div>
        </div>
      `;
    }
    
    // Parse formatting markup in text descriptions
    tabsContentHTML = tabsContentHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    modalContainer.innerHTML = `
      <button id="modal-close-btn" class="modal-close-btn" aria-label="Close modal">✕</button>
      <div class="modal-grid">
        <div class="modal-gallery">
          ${product.image === 'placeholder' ? `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem; text-align: center;">
              <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1" style="stroke: var(--primary-green); margin-bottom: 1rem;">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              <span style="font-size: 0.95rem; font-weight: 500; text-transform: uppercase; color: var(--primary-green-light); letter-spacing: 0.15em;">Coming Soon</span>
            </div>
          ` : `<img src="${product.image}" alt="${product.name}">`}
        </div>
        <div class="modal-details">
          <span class="modal-planet-badge">${subtag} Aligned</span>
          <h3 class="modal-title">${product.name}</h3>
          <p class="modal-tamil">${product.tamilName}</p>
          <div class="modal-rating-row">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <span class="modal-rating-val">${product.rating}</span>
            <span class="modal-reviews-count">(${product.reviews} customer reviews)</span>
          </div>
          <div class="modal-price">₹${product.price} <span>/ 100ml</span></div>
          <p class="modal-desc">${product.description}</p>
          
          <div class="modal-tabs" id="modal-tabs-header">
            ${tabsButtonsHTML}
          </div>
          
          <div class="modal-tabs-body">
            ${tabsContentHTML}
          </div>
          
          <div class="modal-actions">
            <button class="btn-modal-add ${product.isComingSoon ? 'disabled' : ''}" id="modal-add-btn">
              ${product.isComingSoon ? 'Coming Soon / Pre-order' : 'Add Aligned Oil to Cart'}
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Wire modal triggers
    const closeBtn = modalContainer.querySelector("#modal-close-btn");
    closeBtn.addEventListener("click", closeModal);
    
    // Tab switching
    const tabBtns = modalContainer.querySelectorAll(".modal-tab-btn");
    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const targetTab = btn.dataset.tab;
        modalContainer.querySelectorAll(".modal-tab-content").forEach(content => {
          if (content.id === `tab-${targetTab}`) {
            content.classList.add("active");
          } else {
            content.classList.remove("active");
          }
        });
      });
    });
    
    // Add to cart in modal
    const modalAddBtn = modalContainer.querySelector("#modal-add-btn");
    modalAddBtn.addEventListener("click", () => {
      if (!product.isComingSoon) {
        addToCart(product.id);
        closeModal();
      } else {
        showToast(`"${product.name}" pre-order submitted! We will contact you once stock arrives.`, "info");
        closeModal();
      }
    });
    
    productModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  
  function closeModal() {
    productModal.classList.remove("open");
    document.body.style.overflow = "";
    activeModalProduct = null;
  }

  // --- FLOATING TOAST NOTIFICATION ---
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = "toast";
    
    const iconHTML = type === "success" ? `
      <div class="toast-success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
    ` : `
      <div class="toast-success-icon" style="background: var(--river-blue);">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
      </div>
    `;
    
    toast.innerHTML = `
      ${iconHTML}
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.style.transform = "translateY(50px)";
      toast.style.opacity = "0";
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 2800);
  }
});
