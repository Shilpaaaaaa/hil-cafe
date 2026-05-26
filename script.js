// ===== Configuration =====
const CAFE_CONFIG = {
    name: 'HIL CAFE',
    whatsappNumber: '916361955563', // Format: country code + number (no + or spaces)
    currency: '₹'
};

// ===== Menu Data =====
const menuItems = [
    {
        id: 1,
        name: 'Cappuccino',
        description: 'Rich espresso with steamed milk and foam',
        price: 120,
        icon: '☕',
        category: 'Coffee'
    },
    {
        id: 2,
        name: 'Latte',
        description: 'Smooth espresso with steamed milk',
        price: 130,
        icon: '🥛',
        category: 'Coffee'
    },
    {
        id: 3,
        name: 'Espresso',
        description: 'Strong and bold coffee shot',
        price: 90,
        icon: '☕',
        category: 'Coffee'
    },
    {
        id: 4,
        name: 'Cold Coffee',
        description: 'Refreshing iced coffee with milk',
        price: 140,
        icon: '🧊',
        category: 'Cold Drinks'
    },
    {
        id: 5,
        name: 'Croissant',
        description: 'Buttery and flaky French pastry',
        price: 80,
        icon: '🥐',
        category: 'Bakery'
    },
    {
        id: 6,
        name: 'Chocolate Cake',
        description: 'Rich and moist chocolate delight',
        price: 150,
        icon: '🍰',
        category: 'Desserts'
    },
    {
        id: 7,
        name: 'Sandwich',
        description: 'Fresh vegetable sandwich with cheese',
        price: 110,
        icon: '🥪',
        category: 'Food'
    },
    {
        id: 8,
        name: 'Muffin',
        description: 'Freshly baked blueberry muffin',
        price: 70,
        icon: '🧁',
        category: 'Bakery'
    },
    {
        id: 9,
        name: 'Green Tea',
        description: 'Healthy and refreshing green tea',
        price: 60,
        icon: '🍵',
        category: 'Tea'
    },
    {
        id: 10,
        name: 'Fruit Smoothie',
        description: 'Fresh mixed fruit smoothie',
        price: 160,
        icon: '🥤',
        category: 'Cold Drinks'
    }
];

// ===== Cart State =====
let cart = [];

// ===== DOM Elements =====
const menuItemsContainer = document.getElementById('menu-items');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const closeModalBtn = document.getElementById('close-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const sendOrderBtn = document.getElementById('send-order-btn');
const emptyCartMessage = document.getElementById('empty-cart-message');

// ===== Initialize App =====
function init() {
    loadCartFromStorage();
    renderMenuItems();
    updateCartUI();
    attachEventListeners();
}

// ===== Render Menu Items =====
function renderMenuItems() {
    menuItemsContainer.innerHTML = menuItems.map(item => `
        <div class="menu-item" data-id="${item.id}">
            <div class="item-icon">${item.icon}</div>
            <h3 class="item-name">${item.name}</h3>
            <p class="item-description">${item.description}</p>
            <div class="item-footer">
                <span class="item-price">${CAFE_CONFIG.currency}${item.price}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===== Add to Cart =====
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    animateCartButton();
    
    // Show feedback
    showNotification(`${item.name} added to cart!`);
}

// ===== Update Cart UI =====
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update cart count
    cartCount.textContent = totalItems;
    cartCount.classList.toggle('hidden', totalItems === 0);

    // Update cart total
    cartTotal.textContent = `${CAFE_CONFIG.currency}${totalPrice}`;

    // Update send order button
    sendOrderBtn.disabled = cart.length === 0;

    // Render cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        emptyCartMessage.classList.remove('hidden');
    } else {
        emptyCartMessage.classList.add('hidden');
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.icon} ${item.name}</div>
                    <div class="cart-item-price">${CAFE_CONFIG.currency}${item.price} each</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// ===== Increase Quantity =====
function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += 1;
        saveCartToStorage();
        updateCartUI();
    }
}

// ===== Decrease Quantity =====
function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(itemId);
            return;
        }
        saveCartToStorage();
        updateCartUI();
    }
}

// ===== Remove from Cart =====
function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    saveCartToStorage();
    updateCartUI();
    showNotification('Item removed from cart');
}

// ===== Cart Modal Functions =====
function openCartModal() {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== WhatsApp Integration =====
function sendOrderViaWhatsApp() {
    if (cart.length === 0) return;

    // Format order message
    let message = `🍽️ *New Order from ${CAFE_CONFIG.name}*\n\n`;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        message += `${item.icon} *${item.name}* x${item.quantity} - ${CAFE_CONFIG.currency}${itemTotal}\n`;
    });

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\n💰 *Total: ${CAFE_CONFIG.currency}${totalPrice}*\n\n`;
    message += `Thank you! 😊`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Optional: Clear cart after sending (uncomment if desired)
    // setTimeout(() => {
    //     cart = [];
    //     saveCartToStorage();
    //     updateCartUI();
    //     closeCartModal();
    //     showNotification('Order sent! Thank you!');
    // }, 1000);
}

// ===== Local Storage Functions =====
function saveCartToStorage() {
    try {
        localStorage.setItem('hilCafeCart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('hilCafeCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (error) {
        console.error('Error loading cart:', error);
        cart = [];
    }
}

// ===== Utility Functions =====
function animateCartButton() {
    cartBtn.classList.add('pulse');
    setTimeout(() => {
        cartBtn.classList.remove('pulse');
    }, 500);
}

function showNotification(message) {
    // Simple notification (you can enhance this with a toast library)
    console.log('Notification:', message);
    
    // Optional: Create a simple toast notification
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 150px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 3000;
        animation: fadeInOut 2s ease;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// ===== Event Listeners =====
function attachEventListeners() {
    // Cart button click
    cartBtn.addEventListener('click', openCartModal);
    
    // Close modal button
    closeModalBtn.addEventListener('click', closeCartModal);
    
    // Close modal when clicking outside
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
    
    // Send order button
    sendOrderBtn.addEventListener('click', sendOrderViaWhatsApp);
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartModal.classList.contains('active')) {
            closeCartModal();
        }
    });
}

// ===== Add CSS for toast animation =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        15%, 85% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// ===== Initialize on DOM Load =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===== Export functions to global scope for inline onclick handlers =====
window.addToCart = addToCart;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.removeFromCart = removeFromCart;

// Made with Bob
