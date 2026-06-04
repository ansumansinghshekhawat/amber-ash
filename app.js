// -------------------------------------------------------------
// Amber & Ash - E-Commerce App State and Interactivity
// -------------------------------------------------------------

// Application State
const state = {
  activeSection: 'home',
  cart: [],
  activeCandleIndex: 0,
  activeCandleSize: 1, // 1 (Set of 3 / Standard) or 2 (Gift Pack / Grande)
  
  // Revised Candles Database (Exclusively Rainbow Drift, Aura Scented Vessel, and Lavender Dream)
  candles: [
    {
      name: 'Rainbow Drift',
      price1: 399.00,
      price2: 449.00,
      label1: 'Set of 3',
      sub1: '₹399',
      label2: 'Gift Pack',
      sub2: '₹449',
      img: 'product2.png',
      bgCol: '#d3f3f1',
      bgImg: 'ChatGPT Image Jun 3, 2026, 08_50_00 AM.png',
      bgText: 'RAINBOW',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(233, 183, 206, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Golden Sandalwood',
      price1: 299.00,
      price2: 399.00,
      label1: 'Standard',
      sub1: '₹299',
      label2: 'Grande',
      sub2: '₹399',
      img: 'product6.jpg',
      bgCol: 'linear-gradient(135deg, #f5e6d3, #d9b48f)',
      bgImg: '',
      bgText: 'SANDALWOOD',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(163, 112, 76, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Moon Petals',
      price1: 499.00,
      price2: 699.00,
      label1: 'Standard',
      sub1: '₹499',
      label2: 'Grande',
      sub2: '₹699',
      img: 'product3.png',
      bgCol: '#d397fa',
      bgImg: '',
      bgText: 'MOON PETALS',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(255, 239, 193, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Forest Rose',
      price1: 349.00,
      price2: 449.00,
      label1: 'Standard',
      sub1: '₹349',
      label2: 'Grande',
      sub2: '₹449',
      img: 'product7.jpg',
      bgCol: 'linear-gradient(135deg, #e8dcd8, #bfa099)',
      bgImg: '',
      bgText: 'FOREST ROSE',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(140, 88, 74, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Lavender Dream',
      price1: 249.00,
      price2: 299.00,
      label1: 'Standard',
      sub1: '₹249',
      label2: 'Grande',
      sub2: '₹299',
      img: 'product4.png',
      bgCol: '#e4a7c5',
      bgImg: '',
      bgText: 'LAVENDER',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(228, 167, 197, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Amber & Ash',
      price1: 399.00,
      price2: 499.00,
      label1: 'Standard',
      sub1: '₹399',
      label2: 'Grande',
      sub2: '₹499',
      img: 'product8.png',
      bgCol: 'linear-gradient(135deg, #ebdacf, #cba28f)',
      bgImg: '',
      bgText: 'AMBER & ASH',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(156, 90, 60, 0.4) 0%, rgba(0,0,0,0) 70%)'
    },
    {
      name: 'Ice Match',
      price1: 299.00,
      price2: 349.00,
      label1: 'Standard',
      sub1: '₹299',
      label2: 'Grande',
      sub2: '₹349',
      img: 'product5.png',
      bgCol: 'linear-gradient(135deg, #c9efdc, #f7f2ab)',
      bgImg: '',
      bgText: 'ICE MATCH',
      isPurple: false,
      glow: 'radial-gradient(circle, rgba(74, 158, 72, 0.4) 0%, rgba(0,0,0,0) 70%)'
    }
  ],
  
  // Soaps Catalog (Consistent Rupee Pricing)
  soaps: {
    'Raspberry Pastry Delice': { price: 99.00, img: 'soap1.jpg' },
    'Pure Honey Oasis Bar': { price: 119.00, img: 'soap2.jpg' },
    'Kiwi Strawberry Seed Bar': { price: 109.00, img: 'soap3.jpg' },
    'Glycerin Toy Surprise Kids Bar': { price: 99.00, img: 'soap4.jpg' },
    'Golden Turmeric Honey Healing Bar': { price: 129.00, img: 'soap5.jpg' },
    'Espresso Macchiato Scrub Bar': { price: 119.00, img: 'soap6.jpg' }
  }
};

// DOM Elements
const elements = {
  screensWrapper: document.querySelector('.screens-wrapper'),
  navItems: document.querySelectorAll('.nav-item'),
  cartToggleBtn: document.getElementById('cartToggleBtn'),
  cartOverlay: document.getElementById('cartOverlay'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartItemsContainer: document.getElementById('cartItemsContainer'),
  cartCount: document.getElementById('cartCount'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  infoModalOverlay: document.getElementById('infoModalOverlay'),
  slides: document.querySelectorAll('#heroSlideshow .slide'),
  
  // Candle Redesign Selectors
  candleGlow: document.getElementById('candleGlow'),
  candleTitle: document.getElementById('candleTitle'),
  candlePrice: document.getElementById('candlePrice'),
  sizeOpt8: document.getElementById('sizeOpt8'),
  sizeOpt16: document.getElementById('sizeOpt16'),
  optLabel1: document.getElementById('optLabel1'),
  optSub1: document.getElementById('optSub1'),
  optLabel2: document.getElementById('optLabel2'),
  optSub2: document.getElementById('optSub2'),
  candleShowcaseBg: document.getElementById('candleShowcaseBg'),
  candleCarouselTrack: document.getElementById('candleCarouselTrack'),
  candleBgImg1: document.getElementById('candleBgImg1'),
  candleBgText: document.getElementById('candleBgText'),
  candleSlide0: document.getElementById('candleSlide0'),
  candleSlide1: document.getElementById('candleSlide1'),
  candleSlide2: document.getElementById('candleSlide2'),
  candleSlide3: document.getElementById('candleSlide3'),
  candleSlide4: document.getElementById('candleSlide4'),
  candleSlide5: document.getElementById('candleSlide5'),
  candleSlide6: document.getElementById('candleSlide6')
};

// -------------------------------------------------------------
// Section Navigation Logic
// -------------------------------------------------------------
function navigateToSection(sectionId) {
  // Update state
  state.activeSection = sectionId;

  // Translate wrapper based on section
  if (sectionId === 'home') {
    offset = 0;
    document.body.classList.remove('theme-soap', 'theme-candles-p0', 'theme-candles-p1', 'theme-candles-p2', 'theme-candles-p3', 'theme-candles-p4', 'theme-candles-p5', 'theme-candles-p6');
  } else if (sectionId === 'candles') {
    offset = -33.3333;
    document.body.classList.remove('theme-soap');
    updateCandleSectionUI();
  } else if (sectionId === 'soap') {
    offset = -66.6666;
    document.body.classList.remove('theme-candles-p0', 'theme-candles-p1', 'theme-candles-p2', 'theme-candles-p3', 'theme-candles-p4', 'theme-candles-p5', 'theme-candles-p6');
    document.body.classList.add('theme-soap');
  }

  elements.screensWrapper.style.transform = `translateX(${offset}%)`;

  // Update navigation items active state
  elements.navItems.forEach(item => {
    item.classList.remove('active');
  });

  const activeNav = document.getElementById(`nav-${sectionId}`);
  if (activeNav) {
    activeNav.classList.add('active');
  }

  // Scroll target view back to top
  const targetView = document.getElementById(`${sectionId}View`);
  if (targetView) {
    targetView.scrollTop = 0;
  }
}

// -------------------------------------------------------------
// Homepage Rotating Slideshow Logic
// -------------------------------------------------------------
let currentSlideIndex = 0;
let slideshowInterval;

function startSlideshow() {
  if (elements.slides.length <= 1) return;
  
  slideshowInterval = setInterval(() => {
    // Hide current slide
    elements.slides[currentSlideIndex].classList.remove('active');
    
    // Increment slide index and wrap around
    currentSlideIndex = (currentSlideIndex + 1) % elements.slides.length;
    
    // Show next slide
    elements.slides[currentSlideIndex].classList.add('active');
  }, 5000); // changes after every five second and this loop will continue
}

// -------------------------------------------------------------
// Redesigned Candles Sliding & Selection Logic
// -------------------------------------------------------------
function updateCandleSectionUI() {
  const currentCandle = state.candles[state.activeCandleIndex];
  
  // Set Info text details
  elements.candleTitle.textContent = currentCandle.name;
  
  // Set Option labels text
  elements.optLabel1.textContent = currentCandle.label1;
  elements.optSub1.textContent = currentCandle.sub1;
  elements.optLabel2.textContent = currentCandle.label2;
  elements.optSub2.textContent = currentCandle.sub2;
  
  // Carousel Slide Transitions (Circular Loop for N products)
  const numCandles = state.candles.length;
  for (let idx = 0; idx < numCandles; idx++) {
    const slide = elements[`candleSlide${idx}`];
    if (slide) {
      if (idx === state.activeCandleIndex) {
        slide.className = 'candle-slide active-slide';
      } else if (idx === (state.activeCandleIndex + 1) % numCandles) {
        slide.className = 'candle-slide next-slide';
      } else if (idx === (state.activeCandleIndex - 1 + numCandles) % numCandles) {
        slide.className = 'candle-slide prev-slide';
      } else {
        slide.className = 'candle-slide far-slide';
      }
    }
  }
  
  // Background Image Cross-Fade: only Index 0 has background image overlay
  if (state.activeCandleIndex === 0) {
    if (elements.candleBgImg1) elements.candleBgImg1.classList.add('active');
  } else {
    if (elements.candleBgImg1) elements.candleBgImg1.classList.remove('active');
  }

  // Dynamic Background Text update with smooth fade out/in
  if (elements.candleBgText) {
    elements.candleBgText.classList.remove('active');
    setTimeout(() => {
      elements.candleBgText.textContent = currentCandle.bgText || '';
      elements.candleBgText.classList.add('active');
    }, 250);
  }
  
  if (elements.candleShowcaseBg) {
    elements.candleShowcaseBg.style.background = currentCandle.bgCol;
  }
  
  // Set active section class based on active candle theme
  if (state.activeSection === 'candles') {
    document.body.classList.remove('theme-candles-p0', 'theme-candles-p1', 'theme-candles-p2', 'theme-candles-p3', 'theme-candles-p4', 'theme-candles-p5', 'theme-candles-p6');
    document.body.classList.add(`theme-candles-p${state.activeCandleIndex}`);
  }
  
  // Reset active size selections
  state.activeCandleSize = 1;
  elements.sizeOpt8.classList.add('active');
  elements.sizeOpt16.classList.remove('active');
  
  // Update pricing text in card
  elements.candlePrice.textContent = `₹${currentCandle.price1.toFixed(0)}`;
}

function prevCandle() {
  state.activeCandleIndex = (state.activeCandleIndex - 1 + state.candles.length) % state.candles.length;
  updateCandleSectionUI();
}

function nextCandle() {
  state.activeCandleIndex = (state.activeCandleIndex + 1) % state.candles.length;
  updateCandleSectionUI();
}

function selectCandleSize(optionIndex) {
  state.activeCandleSize = optionIndex;
  const currentCandle = state.candles[state.activeCandleIndex];
  
  if (optionIndex === 1) {
    elements.sizeOpt8.classList.add('active');
    elements.sizeOpt16.classList.remove('active');
    elements.candlePrice.textContent = `₹${currentCandle.price1.toFixed(0)}`;
  } else {
    elements.sizeOpt8.classList.remove('active');
    elements.sizeOpt16.classList.add('active');
    elements.candlePrice.textContent = `₹${currentCandle.price2.toFixed(0)}`;
  }
}

// Legacy animateProductChange removed

function addActiveCandleToCart() {
  const currentCandle = state.candles[state.activeCandleIndex];
  const sizeLabel = state.activeCandleSize === 1 ? currentCandle.label1 : currentCandle.label2;
  const name = `${currentCandle.name} (${sizeLabel})`;
  const price = state.activeCandleSize === 1 ? currentCandle.price1 : currentCandle.price2;
  
  // Custom thumbnail class key for cart list view
  const imgSource = currentCandle.img;
  
  addToCart(name, price, imgSource);
}

// -------------------------------------------------------------
// Shopping Cart Operations (Indian Rupee Formatting)
// -------------------------------------------------------------
function addToCart(name, price, imgSource) {
  const existingItemIndex = state.cart.findIndex(item => item.name === name);

  if (existingItemIndex > -1) {
    state.cart[existingItemIndex].quantity += 1;
  } else {
    state.cart.push({
      name: name,
      price: price,
      imgSource: imgSource,
      quantity: 1
    });
  }

  updateCartUI();
  bounceCartBadge();
  
  setTimeout(() => {
    openCart();
  }, 350);
}

function updateCartQuantity(name, change) {
  const itemIndex = state.cart.findIndex(item => item.name === name);
  if (itemIndex > -1) {
    state.cart[itemIndex].quantity += change;
    
    // If quantity is 0 or less, remove item
    if (state.cart[itemIndex].quantity <= 0) {
      state.cart.splice(itemIndex, 1);
    }
    
    updateCartUI();
  }
}

function removeCartItem(name) {
  const itemIndex = state.cart.findIndex(item => item.name === name);
  if (itemIndex > -1) {
    state.cart.splice(itemIndex, 1);
    updateCartUI();
  }
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCount.textContent = totalCount;

  elements.cartItemsContainer.innerHTML = '';

  if (state.cart.length === 0) {
    elements.cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <p>Your curation is currently empty.</p>
        <button class="secondary-btn" onclick="closeCart(); navigateToSection('candles')">Find your companion</button>
      </div>
    `;
    elements.cartSubtotal.textContent = '₹0.00';
    return;
  }

  state.cart.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';

    let visualHTML = '';
    if (item.imgSource.includes('.png') || item.imgSource.includes('.jpg')) {
      visualHTML = `<img src="${item.imgSource}" class="cart-item-img" alt="${item.name}">`;
    } else {
      visualHTML = `<div class="cart-item-visual-thumb ${item.imgSource}"></div>`;
    }

    itemCard.innerHTML = `
      ${visualHTML}
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <span class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
      </div>
      <div class="cart-item-controls">
        <button class="cart-qty-btn" onclick="updateCartQuantity('${item.name}', -1)">-</button>
        <span class="cart-qty-val">${item.quantity}</span>
        <button class="cart-qty-btn" onclick="updateCartQuantity('${item.name}', 1)">+</button>
      </div>
      <button class="cart-remove-btn" onclick="removeCartItem('${item.name}')" aria-label="Remove item">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    `;
    elements.cartItemsContainer.appendChild(itemCard);
  });

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  elements.cartSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
}

// Visual animations
function bounceCartBadge() {
  elements.cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => {
    elements.cartBtn.style.transform = '';
  }, 200);
}

// Cart UI Drawer Toggles
function openCart() {
  elements.cartOverlay.classList.add('active');
}

function closeCart() {
  elements.cartOverlay.classList.remove('active');
}

// -------------------------------------------------------------
// Dialog & Modal Toggles
// -------------------------------------------------------------
function openInfoModal() {
  elements.infoModalOverlay.classList.add('active');
}

function closeInfoModal() {
  elements.infoModalOverlay.classList.remove('active');
}

function handleSubscribe(event) {
  event.preventDefault();
  alert(`Portal Sign In ritual simulated! Checking credentials...`);
  closeInfoModal();
}

function checkoutAlert() {
  alert("Thank you for exploring Amber & Ash. Your checkout ritual is successfully simulated! Every curation is crafted with care.");
  state.cart = [];
  updateCartUI();
  closeCart();
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  startSlideshow();
  
  // Bind dynamic selectors to ensure references are captured
  elements.candleGlow = document.getElementById('candleGlow');
  elements.candleTitle = document.getElementById('candleTitle');
  elements.candlePrice = document.getElementById('candlePrice');
  elements.sizeOpt8 = document.getElementById('sizeOpt8');
  elements.sizeOpt16 = document.getElementById('sizeOpt16');
  elements.optLabel1 = document.getElementById('optLabel1');
  elements.optSub1 = document.getElementById('optSub1');
  elements.optLabel2 = document.getElementById('optLabel2');
  elements.optSub2 = document.getElementById('optSub2');
  elements.candleShowcaseBg = document.getElementById('candleShowcaseBg');
  elements.candleCarouselTrack = document.getElementById('candleCarouselTrack');
  elements.candleBgImg1 = document.getElementById('candleBgImg1');
  elements.candleBgText = document.getElementById('candleBgText');
  elements.candleSlide0 = document.getElementById('candleSlide0');
  elements.candleSlide1 = document.getElementById('candleSlide1');
  elements.candleSlide2 = document.getElementById('candleSlide2');
  elements.candleSlide3 = document.getElementById('candleSlide3');
  elements.candleSlide4 = document.getElementById('candleSlide4');
  elements.candleSlide5 = document.getElementById('candleSlide5');
  elements.candleSlide6 = document.getElementById('candleSlide6');
});

// Event Listeners
elements.cartToggleBtn.addEventListener('click', openCart);
elements.closeCartBtn.addEventListener('click', closeCart);

// Close overlay when clicking background
elements.cartOverlay.addEventListener('click', (e) => {
  if (e.target === elements.cartOverlay) {
    closeCart();
  }
});

elements.infoModalOverlay.addEventListener('click', (e) => {
  if (e.target === elements.infoModalOverlay) {
    closeInfoModal();
  }
});
