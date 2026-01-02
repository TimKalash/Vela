// Product Data
const products = [
    {
        id: 1,
        name: "Premium Car Wash Kit",
        price: 49.99,
        description: "Complete car wash solution with premium soap, microfiber towels, and wheel cleaner. Perfect for maintaining your vehicle's shine.",
        image: "🚗",
        category: "Kits"
    },
    {
        id: 2,
        name: "Ceramic Wax Coating",
        price: 79.99,
        description: "Advanced ceramic wax that provides long-lasting protection and a brilliant shine. Easy to apply, professional results.",
        image: "✨",
        category: "Wax"
    },
    {
        id: 3,
        name: "Interior Detailer Spray",
        price: 24.99,
        description: "Premium interior cleaner that safely cleans and protects all interior surfaces. Safe for leather, vinyl, and plastic.",
        image: "🧽",
        category: "Cleaners"
    },
    {
        id: 4,
        name: "Microfiber Towel Set",
        price: 34.99,
        description: "Professional-grade microfiber towels. Ultra-soft and highly absorbent. Set of 6 premium towels in various sizes.",
        image: "🧺",
        category: "Tools"
    },
    {
        id: 5,
        name: "Wheel & Tire Cleaner",
        price: 19.99,
        description: "Powerful formula that removes brake dust, grime, and road debris. Safe for all wheel types and tire surfaces.",
        image: "🛞",
        category: "Cleaners"
    },
    {
        id: 6,
        name: "Paint Protection Film",
        price: 299.99,
        description: "Premium clear bra protection film. Self-healing technology protects against scratches, chips, and UV damage.",
        image: "🛡️",
        category: "Protection"
    },
    {
        id: 7,
        name: "Leather Conditioner",
        price: 29.99,
        description: "Rich conditioning formula that restores and protects leather surfaces. Prevents cracking and maintains suppleness.",
        image: "🪑",
        category: "Cleaners"
    },
    {
        id: 8,
        name: "Dual Action Polisher",
        price: 149.99,
        description: "Professional-grade dual action polisher with variable speed control. Perfect for paint correction and polishing.",
        image: "⚡",
        category: "Tools"
    },
    {
        id: 9,
        name: "Complete Detailing Kit",
        price: 199.99,
        description: "Everything you need for a complete detail. Includes wash, wax, interior cleaner, towels, and applicators.",
        image: "📦",
        category: "Kits"
    },
    {
        id: 10,
        name: "Glass Cleaner & Polish",
        price: 16.99,
        description: "Streak-free glass cleaner with anti-fog formula. Perfect for windshields, windows, and mirrors.",
        image: "🔍",
        category: "Cleaners"
    },
    {
        id: 11,
        name: "Foam Cannon",
        price: 89.99,
        description: "High-pressure foam cannon for thick, clinging foam. Attaches to any pressure washer for professional results.",
        image: "🧴",
        category: "Tools"
    },
    {
        id: 12,
        name: "Quick Detailer Spray",
        price: 22.99,
        description: "Lightweight spray that enhances shine and removes light dust between washes. Quick and easy to use.",
        image: "💨",
        category: "Cleaners"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('velaCart')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', handleCheckout);

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Contact Form
    contactForm.addEventListener('submit', handleFormSubmit);

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                closeMobileMenu();
            }
        });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        productModal.classList.remove('active');
    });

    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
        }
    });
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
            <div class="product-image" style="height: 400px; margin: 0;">
                ${product.image}
            </div>
            <div>
                <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--color-dark);">${product.name}</h2>
                <div style="font-size: 2rem; font-weight: 700; color: var(--color-accent); margin-bottom: 1.5rem;">
                    $${product.price.toFixed(2)}
                </div>
                <p style="color: var(--color-text-light); line-height: 1.8; margin-bottom: 1.5rem;">
                    ${product.description}
                </p>
                <div style="margin-bottom: 1.5rem;">
                    <strong>Category:</strong> <span style="color: var(--color-text-light);">${product.category}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); productModal.classList.remove('active');" style="width: 100%;">
                    Add to Cart
                </button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Cart Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                    <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem; align-items: center;">
                        <button onclick="updateQuantity(${item.id}, -1)" style="background: var(--color-light-gray); border: none; width: 30px; height: 30px; border-radius: 4px; cursor: pointer;">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" style="background: var(--color-light-gray); border: none; width: 30px; height: 30px; border-radius: 4px; cursor: pointer;">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('velaCart', JSON.stringify(cart));
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart
function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Checkout
function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\n\nTotal: $${total.toFixed(2)}\n\nThis is a demo site. In a real application, you would be redirected to a payment processor.`);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    closeCartSidebar();
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    alert(`Thank you for your message, ${data.name}!\n\nWe'll get back to you at ${data.email} as soon as possible.\n\nThis is a demo site. In a real application, this would send an email.`);
    
    e.target.reset();
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--color-dark);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Make functions globally available
window.openProductModal = openProductModal;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;



