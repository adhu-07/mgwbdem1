// ==========================================================================
// MAGNIKO - Premium Magnesium Bars Application Logic
// ==========================================================================

// 1. Mock Data Setup
const PRODUCTS = [
    {
        id: 'choco_nut',
        name: 'Choco Nut',
        tag: 'Relax & Recover',
        prices: {
            bite: 2.99,
            large: 5.99
        },
        sizes: {
            bite: 'Bite size (24g)',
            large: 'Large size (60g)'
        },
        desc: 'Organic almond butter blended with premium dark cocoa and crushed hazelnuts, packed with 350mg bioavailable Magnesium Glycinate to ease muscle tension, anxiety, and support deep sleep.',
        themeColor: '#c69fd5',
        images: [
            // SVG shapes representing product mockups
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#c69fd5" opacity="0.8"/><rect x="60" y="50" width="80" height="20" rx="5" fill="#fdfdc9"/><circle cx="100" cy="115" r="25" fill="#ffffff" opacity="0.9"/><text x="100" y="120" font-family="Outfit" font-size="14" font-weight="900" fill="#000000" text-anchor="middle">CHOCO</text>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#c69fd5" opacity="0.6"/><circle cx="80" cy="90" r="15" fill="#ffffff" opacity="0.8"/><circle cx="120" cy="110" r="20" fill="#ffffff" opacity="0.8"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#c69fd5"/><line x1="60" y1="60" x2="140" y2="140" stroke="#fdfdc9" stroke-width="8" stroke-linecap="round"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#c69fd5" opacity="0.5"/><text x="100" y="105" font-family="Outfit" font-size="32" font-weight="900" fill="#000000" text-anchor="middle">MG</text>`
        ]
    },
    {
        id: 'seed_rush',
        name: 'Seed Rush',
        tag: 'Mind & Body Energy',
        prices: {
            bite: 2.79,
            large: 5.49
        },
        sizes: {
            bite: 'Bite size (24g)',
            large: 'Large size (60g)'
        },
        desc: 'Toasted pumpkin seeds, flax seeds, and chia seeds bound together in creamy raw sunflower butter. Highly mineralized to provide clean natural energy and support heart health.',
        themeColor: '#fdfdc9',
        images: [
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#fdfdc9" opacity="0.9" stroke="#c69fd5" stroke-width="2"/><rect x="60" y="50" width="80" height="20" rx="5" fill="#c69fd5"/><circle cx="100" cy="115" r="25" fill="#ffffff" opacity="0.9"/><text x="100" y="120" font-family="Outfit" font-size="14" font-weight="900" fill="#000000" text-anchor="middle">SEED</text>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#fdfdc9" stroke="#c69fd5" opacity="0.6"/><polygon points="100,50 130,120 70,120" fill="#ffffff"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#fdfdc9" stroke="#c69fd5"/><circle cx="100" cy="100" r="30" fill="#c69fd5" opacity="0.4"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#fdfdc9" stroke="#c69fd5" opacity="0.5"/><text x="100" y="105" font-family="Outfit" font-size="32" font-weight="900" fill="#000000" text-anchor="middle">350</text>`
        ]
    },
    {
        id: 'dark_crunch',
        name: 'Dark Crunch',
        tag: 'Calm & Stress Support',
        prices: {
            bite: 3.29,
            large: 6.29
        },
        sizes: {
            bite: 'Bite size (24g)',
            large: 'Large size (60g)'
        },
        desc: 'Rich 70% dark chocolate combined with crispy quinoa puffs and sea salt flakes. Ideal for satisfying chocolate cravings while replenishing magnesium stores and lowering stress hormones.',
        themeColor: '#ffffff',
        images: [
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#ffffff" stroke="#c69fd5" stroke-width="2"/><rect x="60" y="50" width="80" height="20" rx="5" fill="#c69fd5"/><circle cx="100" cy="115" r="25" fill="#fdfdc9" opacity="0.9"/><text x="100" y="120" font-family="Outfit" font-size="14" font-weight="900" fill="#000000" text-anchor="middle">CRUNCH</text>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#ffffff" stroke="#c69fd5" opacity="0.6"/><rect x="65" y="70" width="70" height="60" rx="10" fill="#c69fd5" opacity="0.4"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#ffffff" stroke="#c69fd5"/><circle cx="70" cy="70" r="10" fill="#fdfdc9"/><circle cx="130" cy="130" r="15" fill="#c69fd5"/>`,
            `<rect x="40" y="30" width="120" height="140" rx="20" fill="#ffffff" stroke="#c69fd5" opacity="0.5"/><text x="100" y="105" font-family="Outfit" font-size="32" font-weight="900" fill="#000000" text-anchor="middle">PURE</text>`
        ]
    }
];

// 2. Global State
let state = {
    cart: JSON.parse(localStorage.getItem('mag_cart')) || [],
    currentUser: JSON.parse(localStorage.getItem('mag_user')) || null,
    byobBag: {
        'choco_nut-bite': 0,
        'choco_nut-large': 0,
        'seed_rush-bite': 0,
        'seed_rush-large': 0,
        'dark_crunch-bite': 0,
        'dark_crunch-large': 0
    },
    byobIsGift: false,
    byobGiftMsg: '',
    selectedProductDetail: null,
    selectedDetailSize: 'bite',
    activeDetailThumbIdx: 0,
    currentBannerIndex: 0
};

// DOM References
const app = document.getElementById('app');
const hamburgerBtn = document.getElementById('hamburger-btn');
const cartBtn = document.getElementById('cart-btn');
const menuDrawer = document.getElementById('menu-drawer');
const cartDrawer = document.getElementById('cart-drawer');
const menuOverlay = document.getElementById('menu-overlay');
const cartOverlay = document.getElementById('cart-overlay');
const closeMenuBtn = document.getElementById('close-menu-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const productsGrid = document.getElementById('products-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartBadge = document.getElementById('cart-badge');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const cartAuthNotice = document.getElementById('cart-auth-notice');
const cartLoginLink = document.getElementById('cart-login-link');
const orderBtn = document.getElementById('order-btn');

// Carousel DOM
const carouselTrack = document.getElementById('carousel-track');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselDotsContainer = document.getElementById('carousel-dots');
const prevSlideBtn = document.getElementById('prev-slide');
const nextSlideBtn = document.getElementById('next-slide');

// Modals DOM
const modalSystem = document.getElementById('modal-system');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalWrapper = document.getElementById('modal-wrapper');
const modalCloseBtn = document.getElementById('modal-close-btn');
const viewAccount = document.getElementById('view-account');
const viewByob = document.getElementById('view-byob');
const viewAbout = document.getElementById('view-about');
const viewProductDetail = document.getElementById('view-product-detail');

// Auth Form DOM
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authFormsWrapper = document.getElementById('auth-forms');
const profilePanel = document.getElementById('profile-panel');
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const profileAvatar = document.getElementById('profile-avatar');
const logoutBtn = document.getElementById('logout-btn');

// BYOB DOM
const byobProgressFill = document.getElementById('byob-progress-fill');
const byobCountText = document.getElementById('byob-count-text');
const byobLimitWarning = document.getElementById('byob-limit-warning');
const byobIsGiftCheckbox = document.getElementById('byob-is-gift');
const giftMessageContainer = document.getElementById('gift-message-container');
const byobGiftMsgTextarea = document.getElementById('byob-gift-msg');
const byobBasePriceEl = document.getElementById('byob-base-price');
const byobDiscountEl = document.getElementById('byob-discount-amount');
const byobFinalPriceEl = document.getElementById('byob-final-price');
const byobAddToCartBtn = document.getElementById('byob-add-to-cart-btn');

// Init Banner Interval
let bannerInterval;

// ==========================================================================
// 3. Carousel Banner Functionality
// ==========================================================================
function startBannerTimer() {
    stopBannerTimer();
    bannerInterval = setInterval(() => {
        showBanner((state.currentBannerIndex + 1) % carouselSlides.length);
    }, 5500);
}

function stopBannerTimer() {
    if (bannerInterval) clearInterval(bannerInterval);
}

function showBanner(index) {
    carouselSlides[state.currentBannerIndex].classList.remove('active');
    carouselDotsContainer.children[state.currentBannerIndex].classList.remove('active');
    
    state.currentBannerIndex = index;
    
    carouselSlides[state.currentBannerIndex].classList.add('active');
    carouselDotsContainer.children[state.currentBannerIndex].classList.add('active');
}

// ==========================================================================
// 4. Modal and Navigation Drawers State Machines
// ==========================================================================

function openDrawer(drawer) {
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Custom entry animation text trigger
    if (drawer === cartDrawer) {
        const title = document.getElementById('cart-title-animated');
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'sectionTitleReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
        }, 10);
    }
}

function closeDrawers() {
    menuDrawer.classList.remove('active');
    cartDrawer.classList.remove('active');
    document.body.style.overflow = '';
}

function openModal(viewId) {
    closeDrawers();
    modalSystem.classList.add('active');
    
    // Hide all modal views first
    const views = [viewAccount, viewByob, viewAbout, viewProductDetail];
    views.forEach(v => {
        v.classList.add('hidden');
        v.classList.remove('active');
    });
    
    // Show requested view
    const activeView = document.getElementById(viewId);
    activeView.classList.remove('hidden');
    
    // Trigger animations inside modal after frame render
    setTimeout(() => {
        activeView.classList.add('active');
    }, 50);
    
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalSystem.classList.remove('active');
    document.body.style.overflow = '';
    
    // Delay hiding content until fade animation completes
    setTimeout(() => {
        const views = [viewAccount, viewByob, viewAbout, viewProductDetail];
        views.forEach(v => {
            v.classList.add('hidden');
            v.classList.remove('active');
        });
    }, 500);
}

function openMenuSection(section) {
    if (section === 'account') {
        openModal('view-account');
        updateProfileView();
    } else if (section === 'byob') {
        openModal('view-byob');
        updateByobSummary();
    } else if (section === 'about') {
        openModal('view-about');
    }
}

// ==========================================================================
// 5. Product Page Rendering & Custom Detail Expansion
// ==========================================================================

function renderProductGrid() {
    productsGrid.innerHTML = PRODUCTS.map(p => {
        // Use price of bite size as main display price
        const mainPrice = p.prices.bite.toFixed(2);
        
        return `
            <div class="product-card" onclick="openProductDetail('${p.id}')">
                <div class="product-image-container">
                    <div class="product-image-placeholder">
                        <div class="placeholder-glow" style="background-color: ${p.themeColor};"></div>
                        <svg class="placeholder-svg-bar" viewBox="0 0 200 200">
                            ${p.images[0]}
                        </svg>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-tag">${p.tag}</span>
                    <h3 class="product-card-title">${p.name}</h3>
                    <p class="product-card-desc">${p.desc}</p>
                    <div class="product-card-footer">
                        <span class="product-card-price">From $${mainPrice}</span>
                        <button class="btn-card-action" aria-label="View Product details">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function openProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    state.selectedProductDetail = product;
    state.selectedDetailSize = 'bite';
    state.activeDetailThumbIdx = 0;
    
    renderProductDetailModal();
    openModal('view-product-detail');
}

function renderProductDetailModal() {
    const p = state.selectedProductDetail;
    const activePrice = p.prices[state.selectedDetailSize].toFixed(2);
    
    const displayContainer = document.getElementById('product-detail-dynamic');
    
    displayContainer.innerHTML = `
        <!-- Media Gallery -->
        <div class="product-gallery">
            <div class="main-image-display">
                <svg class="placeholder-svg-bar-main" viewBox="0 0 200 200">
                    ${p.images[state.activeDetailThumbIdx]}
                </svg>
            </div>
            <div class="thumbnail-row">
                ${p.images.map((img, idx) => `
                    <button class="thumb-btn ${idx === state.activeDetailThumbIdx ? 'active' : ''}" onclick="setDetailThumb(${idx})">
                        <svg viewBox="0 0 200 200">
                            ${img}
                        </svg>
                    </button>
                `).join('')}
            </div>
        </div>

        <!-- Info Column -->
        <div class="detail-info">
            <span class="detail-tag">${p.tag}</span>
            <h2 class="detail-title">${p.name}</h2>
            <div class="detail-price" id="detail-price-val">$${activePrice}</div>
            <p class="detail-desc">${p.desc}</p>
            
            <!-- Size Picker -->
            <div class="size-selector-section">
                <span class="section-label">SELECT SIZE</span>
                <div class="size-toggles">
                    <button class="size-toggle-btn ${state.selectedDetailSize === 'bite' ? 'active' : ''}" onclick="setDetailSize('bite')">
                        <span class="size-name">Bite size</span>
                        <span class="size-gram">24gm bar</span>
                    </button>
                    <button class="size-toggle-btn ${state.selectedDetailSize === 'large' ? 'active' : ''}" onclick="setDetailSize('large')">
                        <span class="size-name">Large size</span>
                        <span class="size-gram">60gm bar</span>
                    </button>
                </div>
            </div>

            <button class="btn btn-add-detail" onclick="addProductFromDetailToCart()">
                ADD TO CART
            </button>
        </div>
    `;
}

window.setDetailThumb = function(index) {
    state.activeDetailThumbIdx = index;
    renderProductDetailModal();
};

window.setDetailSize = function(size) {
    state.selectedDetailSize = size;
    renderProductDetailModal();
};

window.addProductFromDetailToCart = function() {
    const p = state.selectedProductDetail;
    const size = state.selectedDetailSize;
    const unitPrice = p.prices[size];
    
    addToCart({
        type: 'standard',
        id: p.id,
        name: p.name,
        size: size,
        unitPrice: unitPrice,
        qty: 1,
        key: `${p.id}-${size}`
    });
    
    closeModal();
    openDrawer(cartDrawer);
};

// ==========================================================================
// 6. Build Your Own Bag (B.Y.O.B.) Customizer
// ==========================================================================

function updateByobSummary() {
    let totalCount = 0;
    let basePrice = 0;
    
    // Sum quantities and standard pricing
    Object.keys(state.byobBag).forEach(key => {
        const [prodId, size] = key.split('-');
        const qty = state.byobBag[key];
        const product = PRODUCTS.find(p => p.id === prodId);
        
        totalCount += qty;
        if (product) {
            basePrice += product.prices[size] * qty;
        }
    });
    
    // Progress fill percentage
    const fillPercent = Math.min((totalCount / 14) * 100, 100);
    byobProgressFill.style.width = `${fillPercent}%`;
    byobCountText.innerText = `${totalCount} / 14 bars added`;
    
    // Limit alerts
    if (totalCount >= 14) {
        byobLimitWarning.classList.add('active');
    } else {
        byobLimitWarning.classList.remove('active');
    }
    
    // Calculate pricing calculations
    const discount = basePrice * 0.15;
    const finalPrice = basePrice - discount;
    
    byobBasePriceEl.innerText = `$${basePrice.toFixed(2)}`;
    byobDiscountEl.innerText = `-$${discount.toFixed(2)}`;
    byobFinalPriceEl.innerText = `$${finalPrice.toFixed(2)}`;
    
    // Add to Cart validation check
    if (totalCount > 0 && totalCount <= 14) {
        byobAddToCartBtn.removeAttribute('disabled');
        byobAddToCartBtn.innerText = `ADD BAG TO CART (${totalCount} BARS)`;
    } else {
        byobAddToCartBtn.setAttribute('disabled', 'true');
        byobAddToCartBtn.innerText = totalCount > 14 
            ? `OVER LIMIT (MAX 14)` 
            : `ADD BAG TO CART (0 BARS)`;
    }
}

function adjustByobItem(key, action) {
    let totalCount = Object.values(state.byobBag).reduce((a, b) => a + b, 0);
    
    if (action === 'plus') {
        if (totalCount >= 14) {
            byobLimitWarning.classList.add('active');
            setTimeout(() => byobLimitWarning.classList.remove('active'), 2000);
            return;
        }
        state.byobBag[key]++;
    } else if (action === 'minus') {
        if (state.byobBag[key] > 0) {
            state.byobBag[key]--;
        }
    }
    
    document.getElementById(`val-${key}`).innerText = state.byobBag[key];
    updateByobSummary();
}

function resetByobBuilder() {
    state.byobBag = {
        'choco_nut-bite': 0,
        'choco_nut-large': 0,
        'seed_rush-bite': 0,
        'seed_rush-large': 0,
        'dark_crunch-bite': 0,
        'dark_crunch-large': 0
    };
    state.byobIsGift = false;
    state.byobGiftMsg = '';
    
    byobIsGiftCheckbox.checked = false;
    giftMessageContainer.classList.add('hidden');
    byobGiftMsgTextarea.value = '';
    
    // Update all value displays
    Object.keys(state.byobBag).forEach(key => {
        document.getElementById(`val-${key}`).innerText = 0;
    });
    
    updateByobSummary();
}

function addByobBagToCart() {
    let totalCount = Object.values(state.byobBag).reduce((a, b) => a + b, 0);
    if (totalCount === 0 || totalCount > 14) return;
    
    // Generate pricing
    let basePrice = 0;
    Object.keys(state.byobBag).forEach(key => {
        const [prodId, size] = key.split('-');
        const qty = state.byobBag[key];
        const product = PRODUCTS.find(p => p.id === prodId);
        if (product) {
            basePrice += product.prices[size] * qty;
        }
    });
    const finalPrice = basePrice * 0.85; // 15% discount applied
    
    const byobItem = {
        type: 'byob',
        key: `byob-${Date.now()}`,
        items: { ...state.byobBag },
        isGift: state.byobIsGift,
        giftMsg: state.byobIsGift ? byobGiftMsgTextarea.value.trim() : '',
        totalPrice: finalPrice,
        qty: 1
    };
    
    addToCart(byobItem);
    resetByobBuilder();
    closeModal();
    openDrawer(cartDrawer);
}

// ==========================================================================
// 7. Cart Operations & State Syncer
// ==========================================================================

function addToCart(newItem) {
    // Check if standard item already in cart
    if (newItem.type === 'standard') {
        const existing = state.cart.find(item => item.type === 'standard' && item.key === newItem.key);
        if (existing) {
            existing.qty += newItem.qty;
        } else {
            state.cart.push(newItem);
        }
    } else {
        // BYOB Bags are always unique due to configuration/time keys
        state.cart.push(newItem);
    }
    
    syncCart();
}

function syncCart() {
    localStorage.setItem('mag_cart', JSON.stringify(state.cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    let count = 0;
    state.cart.forEach(item => {
        count += item.qty;
    });
    cartBadge.innerText = count;
}

function changeCartQty(key, action) {
    const item = state.cart.find(i => i.key === key);
    if (!item) return;
    
    if (action === 'plus') {
        item.qty++;
    } else if (action === 'minus') {
        item.qty--;
        if (item.qty <= 0) {
            state.cart = state.cart.filter(i => i.key !== key);
        }
    }
    syncCart();
}

function removeCartItem(key) {
    state.cart = state.cart.filter(i => i.key !== key);
    syncCart();
}

function renderCart() {
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-message">
                <span class="cart-empty-icon">🛒</span>
                <p>Your bag is empty.</p>
                <p style="font-size:0.85rem; opacity:0.6; margin-top:10px;">Add individual bars or construct your own custom bundle to start recovering.</p>
            </div>
        `;
        cartSubtotal.innerText = '$0.00';
        cartTotal.innerText = '$0.00';
        orderBtn.setAttribute('disabled', 'true');
        return;
    }
    
    orderBtn.removeAttribute('disabled');
    
    let subtotal = 0;
    
    cartItemsContainer.innerHTML = state.cart.map(item => {
        let itemPrice = 0;
        let itemTitle = '';
        let itemDesc = '';
        let imageMarkup = '';
        
        if (item.type === 'standard') {
            itemPrice = item.unitPrice * item.qty;
            subtotal += itemPrice;
            
            const product = PRODUCTS.find(p => p.id === item.id);
            itemTitle = product.name;
            itemDesc = `${item.size === 'bite' ? 'Bite Size (24g)' : 'Large Size (60g)'}`;
            imageMarkup = `<svg class="cart-item-svg" viewBox="0 0 200 200" style="width:40px; height:20px;">${product.images[0]}</svg>`;
        } else if (item.type === 'byob') {
            itemPrice = item.totalPrice * item.qty;
            subtotal += itemPrice;
            
            itemTitle = 'Custom B.Y.O.B Bag';
            
            // Build item description listing counts
            let counts = [];
            let totalBars = 0;
            Object.keys(item.items).forEach(bagKey => {
                const count = item.items[bagKey];
                if (count > 0) {
                    const [pId, size] = bagKey.split('-');
                    const product = PRODUCTS.find(p => p.id === pId);
                    counts.push(`${count}x ${product.name} (${size === 'bite' ? 'Bite' : 'Large'})`);
                    totalBars += count;
                }
            });
            
            itemDesc = `Bundle (${totalBars} bars): ${counts.join(', ')}` + (item.isGift ? ' [Gift Wrapped 🎁]' : '');
            imageMarkup = `<span style="font-size:1.8rem;">📦</span>`;
        }
        
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${imageMarkup}
                </div>
                <div class="cart-item-details">
                    <span class="cart-item-name">${itemTitle}</span>
                    <span class="cart-item-meta">${itemDesc}</span>
                    <div class="cart-item-bottom">
                        <div class="cart-quantity-selector">
                            <button class="cart-qty-btn" onclick="changeCartQty('${item.key}', 'minus')">-</button>
                            <span class="cart-qty-val">${item.qty}</span>
                            <button class="cart-qty-btn" onclick="changeCartQty('${item.key}', 'plus')">+</button>
                        </div>
                        <span class="cart-item-price">$${itemPrice.toFixed(2)}</span>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeCartItem('${item.key}')" aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>
        `;
    }).join('');
    
    cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    cartTotal.innerText = `$${subtotal.toFixed(2)}`;
    
    // Render logged in checkout message helper
    if (state.currentUser) {
        cartAuthNotice.innerHTML = `<p>Ordering as <strong>${state.currentUser.name}</strong></p>`;
    } else {
        cartAuthNotice.innerHTML = `<p>You are checking out as a Guest.</p><a href="#" onclick="openMenuSection('account'); return false;">Log In or Register</a> for faster tracking.`;
    }
}

// ==========================================================================
// 8. Instagram DM Redirect Checkout Flow
// ==========================================================================

function checkoutInstagram() {
    if (state.cart.length === 0) return;
    
    // Compile checkout order items message
    let message = `📦 NEW ORDER REQUEST - MAGNIKO\n`;
    message += `==============================\n\n`;
    
    state.cart.forEach((item, index) => {
        if (item.type === 'standard') {
            const product = PRODUCTS.find(p => p.id === item.id);
            message += `${index + 1}. ${item.qty}x ${product.name} - ${item.size === 'bite' ? 'Bite size (24g)' : 'Large size (60g)'} ($${(item.unitPrice * item.qty).toFixed(2)})\n`;
        } else if (item.type === 'byob') {
            message += `${index + 1}. ${item.qty}x Custom B.Y.O.B Bag ($${(item.totalPrice * item.qty).toFixed(2)})\n`;
            
            let totalBars = 0;
            Object.keys(item.items).forEach(bagKey => {
                const count = item.items[bagKey];
                if (count > 0) {
                    const [pId, size] = bagKey.split('-');
                    const product = PRODUCTS.find(p => p.id === pId);
                    message += `   • ${count}x ${product.name} (${size === 'bite' ? 'Bite' : 'Large'})\n`;
                    totalBars += count;
                }
            });
            message += `   • Total bars: ${totalBars} (15% Package Discount Applied)\n`;
            if (item.isGift) {
                message += `   • Gift Option: Checked 🎁\n`;
                message += `   • Gift Message: "${item.giftMsg || 'None'}"\n`;
            }
        }
    });
    
    let subtotal = 0;
    state.cart.forEach(item => {
        subtotal += item.type === 'standard' ? (item.unitPrice * item.qty) : (item.totalPrice * item.qty);
    });
    
    message += `\n==============================\n`;
    message += `Total Estimated: $${subtotal.toFixed(2)}\n\n`;
    
    if (state.currentUser) {
        message += `Customer: ${state.currentUser.name}\n`;
        message += `Email: ${state.currentUser.email}\n`;
    } else {
        message += `Customer: Guest Checkout\n`;
    }
    
    message += `\nHello! I'd like to place this order request. Please confirm shipping and billing info. Thank you!`;
    
    // Copy message details to clipboard as helper
    navigator.clipboard.writeText(message).then(() => {
        alert("Success! Your order details have been compiled and copied to your clipboard.\n\nWe will now redirect you to MAGNIKO's Instagram inbox where you can paste this message and place your order.");
        
        // Redirect to Instagram inbox thread.
        // Direct thread trigger to mock brand page. 
        // Real redirect uses: https://ig.me/m/magniko_brand or direct inbox
        window.open('https://www.instagram.com/direct/inbox/', '_blank');
    }).catch(err => {
        console.error('Could not copy text: ', err);
        // Direct open fallback if clipboard fails
        window.open('https://www.instagram.com/direct/inbox/', '_blank');
    });
}

// ==========================================================================
// 9. Auth Operations & Views Syncer
// ==========================================================================

function updateProfileView() {
    if (state.currentUser) {
        authFormsWrapper.classList.add('hidden');
        profilePanel.classList.remove('hidden');
        profileName.innerText = state.currentUser.name;
        profileEmail.innerText = state.currentUser.email;
        profileAvatar.innerText = state.currentUser.name.charAt(0).toUpperCase();
        
        // Re-trigger visual text animations on titles for entries
        const t = document.getElementById('account-title-animated');
        t.style.animation = 'none';
        setTimeout(() => {
            t.style.animation = 'sectionTitleReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
        }, 10);
    } else {
        authFormsWrapper.classList.remove('hidden');
        profilePanel.classList.add('hidden');
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    
    // Mock user login
    state.currentUser = {
        name: 'Jane Doe',
        email: email
    };
    
    localStorage.setItem('mag_user', JSON.stringify(state.currentUser));
    updateProfileView();
    syncCart();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    
    // Mock register
    state.currentUser = {
        name: name,
        email: email
    };
    
    localStorage.setItem('mag_user', JSON.stringify(state.currentUser));
    updateProfileView();
    syncCart();
}

function handleLogout() {
    state.currentUser = null;
    localStorage.removeItem('mag_user');
    updateProfileView();
    syncCart();
}

// ==========================================================================
// 10. Event Wireup & Accordions
// ==========================================================================

function setupEventListeners() {
    // Nav Drawer triggers
    hamburgerBtn.addEventListener('click', () => openDrawer(menuDrawer));
    cartBtn.addEventListener('click', () => openDrawer(cartDrawer));
    
    menuOverlay.addEventListener('click', closeDrawers);
    cartOverlay.addEventListener('click', closeDrawers);
    
    closeMenuBtn.addEventListener('click', closeDrawers);
    closeCartBtn.addEventListener('click', closeDrawers);
    
    // Modal controls
    modalBackdrop.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    
    // Menu links click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            
            // Handle specific navigation item targets
            if (section === 'byob') {
                // Change title element to pop
                const title = document.getElementById('byob-title-animated');
                title.style.animation = 'none';
                setTimeout(() => {
                    title.style.animation = 'byobPopReveal 1.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards, byobGradientShift 6s ease infinite';
                }, 10);
            } else if (section === 'about') {
                const title = document.getElementById('about-title-animated');
                title.style.animation = 'none';
                setTimeout(() => {
                    title.style.animation = 'sectionTitleReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
                }, 10);
            }
            
            openMenuSection(section);
        });
    });
    
    // Logo redirect
    document.getElementById('brand-logo').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
        closeDrawers();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Carousel navigation controls
    prevSlideBtn.addEventListener('click', () => {
        let index = (state.currentBannerIndex - 1 + carouselSlides.length) % carouselSlides.length;
        showBanner(index);
        startBannerTimer();
    });
    
    nextSlideBtn.addEventListener('click', () => {
        let index = (state.currentBannerIndex + 1) % carouselSlides.length;
        showBanner(index);
        startBannerTimer();
    });
    
    carouselDotsContainer.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', () => {
            let index = parseInt(dot.getAttribute('data-index'));
            showBanner(index);
            startBannerTimer();
        });
    });
    
    // BYOB sizing buttons plus/minus
    document.querySelectorAll('.byob-counter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-id');
            const action = btn.classList.contains('plus') ? 'plus' : 'minus';
            adjustByobItem(key, action);
        });
    });
    
    // BYOB Gift Option reveal
    byobIsGiftCheckbox.addEventListener('change', () => {
        state.byobIsGift = byobIsGiftCheckbox.checked;
        if (state.byobIsGift) {
            giftMessageContainer.classList.remove('hidden');
        } else {
            giftMessageContainer.classList.add('hidden');
        }
    });
    
    byobAddToCartBtn.addEventListener('click', addByobBagToCart);
    
    // Auth Tabbing system
    tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    });
    
    tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    });
    
    // Forms Actions
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Checkout Action button
    orderBtn.addEventListener('click', checkoutInstagram);
    
    // Accordion for nutrition information on About page
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('active');
            
            // Close other items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
            
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });
}

// Hamburger menu visual morphing lines sync
hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
});
closeMenuBtn.addEventListener('click', () => {
    hamburgerBtn.classList.remove('active');
});
menuOverlay.addEventListener('click', () => {
    hamburgerBtn.classList.remove('active');
});

// ==========================================================================
// 11. App Initialization
// ==========================================================================
let initialized = false;
function init() {
    if (initialized) return;
    initialized = true;
    renderProductGrid();
    syncCart();
    setupEventListeners();
    startBannerTimer();
}

document.addEventListener('DOMContentLoaded', init);
init(); // Manual check trigger if browser complete
