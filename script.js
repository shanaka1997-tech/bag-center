// Product Data
const products = [
    {
        id: 1,
        name: 'Classic Leather Backpack',
        category: 'backpack',
        price: 129.99,
        rating: '★★★★★',
        description: 'Premium leather backpack with laptop compartment',
        icon: '🎒'
    },
    {
        id: 2,
        name: 'Urban Tote Bag',
        category: 'tote',
        price: 89.99,
        rating: '★★★★☆',
        description: 'Spacious tote perfect for daily use',
        icon: '👜'
    },
    {
        id: 3,
        name: 'Crossbody Sling',
        category: 'crossbody',
        price: 59.99,
        rating: '★★★★★',
        description: 'Lightweight crossbody bag for on-the-go',
        icon: '👝'
    },
    {
        id: 4,
        name: 'Travel Duffle Bag',
        category: 'travel',
        price: 149.99,
        rating: '★★★★★',
        description: 'Large capacity travel bag with multiple compartments',
        icon: '🧳'
    },
    {
        id: 5,
        name: 'Designer Shoulder Bag',
        category: 'tote',
        price: 99.99,
        rating: '★★★★☆',
        description: 'Elegant shoulder bag for professional settings',
        icon: '💼'
    },
    {
        id: 6,
        name: 'Weekend Adventure Pack',
        category: 'backpack',
        price: 119.99,
        rating: '★★★★★',
        description: 'Versatile backpack for weekend getaways',
        icon: '🎒'
    },
    {
        id: 7,
        name: 'Minimalist Crossbody',
        category: 'crossbody',
        price: 69.99,
        rating: '★★★★☆',
        description: 'Sleek minimalist design with maximum functionality',
        icon: '👝'
    },
    {
        id: 8,
        name: 'Business Laptop Bag',
        category: 'tote',
        price: 139.99,
        rating: '★★★★★',
        description: 'Professional laptop bag with organization pockets',
        icon: '💼'
    },
    {
        id: 9,
        name: 'Compact Travel Pouch',
        category: 'travel',
        price: 49.99,
        rating: '★★★★☆',
        description: 'Perfect for organizing travel essentials',
        icon: '🧳'
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
    loadCartFromLocalStorage();
});

// Render Products
function renderProducts(productsToShow) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.icon}</div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="rating">${product.rating}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="add-to-wishlist" onclick="addToWishlist(${product.id})">♡</button>
            </div>
        </div>
    `;
    return card;
}

// Filter Products
function setupEventListeners() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.getAttribute('data-filter');
            filterProducts();
        });
    });

    // Cart Icon Click
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', () => {
        openCart();
    });

    // Modal Close
    const closeBtn = document.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        closeCart();
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleContactSubmit();
    });
}

function filterProducts() {
    const filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    renderProducts(filtered);
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartCount();
        saveCartToLocalStorage();
        showNotification(`${product.name} added to cart!`);
    }
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.name} added to wishlist!`);
    }
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function openCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    renderCartItems();
}

function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <div>$${itemTotal.toFixed(2)}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
    saveCartToLocalStorage();
}

function saveCartToLocalStorage() {
    localStorage.setItem('bag-center-cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('bag-center-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Contact Form Handler
function handleContactSubmit() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    
    showNotification('Thank you for your message! We\'ll get back to you soon.');
    form.reset();
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('cartModal');
    if (e.target === modal) {
        closeCart();
    }
});