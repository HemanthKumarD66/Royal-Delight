const API_BASE = '/api';

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem('royalCart') || '[]');
        return cart.map(item => ({
            productId: parseInt(item.productId) || 0,
            name: item.name || 'Unknown',
            price: parseFloat(item.price) || 0,
            imageUrl: item.imageUrl || '',
            quantity: parseInt(item.quantity) || 1,
            totalPrice: parseFloat(item.totalPrice) || (parseFloat(item.price) * parseInt(item.quantity)) || 0
        })).filter(item => item.productId > 0 && item.price > 0);
    } catch (e) {
        console.error('Error parsing cart:', e);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('royalCart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = count;
}

function addToCart(productId, name, price, imageUrl) {
    let cart = getCart();
    const existing = cart.find(item => item.productId === parseInt(productId));
    
    if (existing) {
        existing.quantity++;
        existing.totalPrice = existing.price * existing.quantity;
    } else {
        cart.push({
            productId: parseInt(productId),
            name: name,
            price: parseFloat(price),
            imageUrl: imageUrl,
            quantity: 1,
            totalPrice: parseFloat(price)
        });
    }
    
    saveCart(cart);
    showToast(name + ' added to cart!');
}

function removeFromCart(productId) {
    let cart = getCart().filter(item => item.productId !== parseInt(productId));
    saveCart(cart);
    loadCart();
}

function updateQuantity(productId, change) {
    let cart = getCart();
    const item = cart.find(i => i.productId === parseInt(productId));
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    item.totalPrice = item.price * item.quantity;
    saveCart(cart);
    loadCart();
}

function clearCart() {
    localStorage.removeItem('royalCart');
    updateCartCount();
}

// ==================== PRODUCT LOADING ====================

let allProducts = [];
let currentCategory = 'all';

async function loadProducts() {
    try {
        const response = await fetch(API_BASE + '/products');
        const result = await response.json();
        
        if (result.success) {
            allProducts = result.data;
            displayProducts(allProducts);
        }
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('productsGrid').innerHTML = 
            '<div style="text-align:center; padding:40px; color:#666;">Failed to load products. Please refresh.</div>';
    }
}

function displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    if (products.length === 0) {
        grid.innerHTML = '<div style="text-align:center; padding:40px; color:#666;">No products available.</div>';
        return;
    }
    
    grid.innerHTML = products.map(p => `
        <div class="product-card" data-name="${p.name.toLowerCase()}" data-category="${(p.category || '').toLowerCase()}">
            <img src="${p.imageUrl || 'https://via.placeholder.com/400x220?text=Royal+Delight'}" 
                 alt="${p.name}" class="product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/400x220?text=Royal+Delight'">
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-description">${p.description || 'Premium quality royal delicacy'}</div>
                <div class="product-price-row">
                    <div class="product-price">₹${p.price}</div>
                </div>
                <button class="add-to-cart-btn" onclick='addToCart(${p.id}, "${p.name.replace(/"/g, '\\"')}", ${p.price}, "${p.imageUrl || ''}")'>
                    <span>🛒</span> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function searchProducts() {
    const keyword = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
        const name = card.getAttribute('data-name');
        const category = card.getAttribute('data-category');
        const matchesSearch = name.includes(keyword);
        const matchesCategory = currentCategory === 'all' || category === currentCategory.toLowerCase();
        const isVisible = matchesSearch && matchesCategory;
        card.style.display = isVisible ? 'block' : 'none';
        if (isVisible) visibleCount++;
    });
    
    const grid = document.getElementById('productsGrid');
    const noResults = grid.querySelector('.no-results');
    if (noResults) noResults.remove();
    
    if (visibleCount === 0) {
        grid.innerHTML += '<div class="no-results" style="text-align:center; padding:40px; color:#666; grid-column:1/-1;">No products found</div>';
    }
}

function filterByCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    searchProducts();
}

// ==================== CART PAGE ====================

function loadCart() {
    const cart = getCart();
    const container = document.getElementById('cartItems');
    const bottomBar = document.getElementById('cartBottomBar');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some royal delicacies to your cart!</p>
                <a href="/" class="back-to-menu-btn">← Back to Menu</a>
            </div>
        `;
        if (bottomBar) bottomBar.style.display = 'none';
        return;
    }
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.totalPrice;
    });
    
    console.log('Cart items:', cart);
    console.log('Subtotal:', subtotal);
    
    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `
            <div class="cart-item">
                <img src="${item.imageUrl || 'https://via.placeholder.com/80?text=RD'}" class="cart-item-image" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80?text=RD'">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} each</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.productId}, -1)">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.productId}, 1)">+</button>
                    </div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:1.3rem; font-weight:700; color:var(--royal-gold-dark);">₹${item.totalPrice.toFixed(2)}</div>
                    <button class="remove-btn" onclick="removeFromCart(${item.productId})">Remove</button>
                </div>
            </div>
        `;
    });
    
    itemsHtml += `
        <div style="text-align:center; margin-top:20px;">
            <a href="/" class="back-to-menu-btn">← Back to Menu</a>
        </div>
    `;
    
    container.innerHTML = itemsHtml;
    
    if (bottomBar) {
        bottomBar.style.display = 'flex';
        const totalElement = document.getElementById('totalPrice');
        if (totalElement) {
            totalElement.textContent = subtotal.toFixed(2);
        }
        console.log('Total displayed:', subtotal.toFixed(2));
    }
}

function goToPayment() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    window.location.href = '/payment';
}

// ==================== PAYMENT PAGE ====================

function loadPaymentSummary() {
    const cart = getCart();
    const summary = document.getElementById('orderSummary');
    
    if (!summary) return;
    
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.totalPrice;
    });
    
    summary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row">
            <span>Subtotal</span>
            <span>₹${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <span>Total Amount</span>
            <span>₹${subtotal.toFixed(2)}</span>
        </div>
    `;
}

async function placeOrder(event) {
    event.preventDefault();
    
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const orderData = {
        customerName: document.getElementById('customerName').value.trim(),
        phoneNumber: document.getElementById('phoneNumber').value.trim(),
        address: document.getElementById('address').value.trim(),
        paymentMethod: 'CASH_ON_DELIVERY',
        items: cart.map(item => ({
            productId: item.productId,
            productName: item.name,
            price: item.price,
            quantity: item.quantity,
            totalPrice: item.totalPrice,
            imageUrl: item.imageUrl
        }))
    };
    
    const btn = event.target.querySelector('.order-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Processing...';
    btn.disabled = true;
    
    try {
        const response = await fetch(API_BASE + '/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            const orderToStore = {
                id: result.data.id,
                customerName: result.data.customerName,
                phoneNumber: result.data.phoneNumber,
                address: result.data.address,
                totalAmount: result.data.totalAmount,
                deliveryCharge: result.data.deliveryCharge,
                paymentMethod: result.data.paymentMethod,
                orderStatus: result.data.orderStatus,
                orderDate: result.data.orderDate,
                orderItems: result.data.orderItems || []
            };
            localStorage.setItem('lastOrder', JSON.stringify(orderToStore));
            console.log('Order stored:', orderToStore);
            clearCart();
            console.log('Redirecting to /success...');
            window.location.href = '/success';
        } else {
            showToast(result.message || 'Failed to place order');
            btn.textContent = originalText;
            btn.disabled = false;
        }
    } catch (error) {
        console.error('Order error:', error);
        showToast('Network error. Please try again.');
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

// ==================== SUCCESS PAGE ====================

function showOrderSuccess() {
    console.log('showOrderSuccess() called from app.js');
    
    const orderData = JSON.parse(localStorage.getItem('lastOrder') || '{}');
    const details = document.getElementById('orderDetails');
    
    if (!details) {
        console.error('orderDetails element not found');
        return;
    }
    
    if (!orderData.id) {
        details.innerHTML = '<div style="text-align:center; color:#666; padding:40px;">No order information found. <a href="/">Go Home</a></div>';
        return;
    }
    
    let dateStr = 'N/A';
    try {
        if (orderData.orderDate) {
            const date = new Date(orderData.orderDate);
            dateStr = date.toLocaleString();
        }
    } catch (e) {
        dateStr = orderData.orderDate || 'N/A';
    }
    
    const totalAmount = orderData.totalAmount ? parseFloat(orderData.totalAmount).toFixed(2) : '0.00';
    
    details.innerHTML = `
        <h3>🎉 Order Confirmation</h3>
        <div class="detail-row">
            <span class="detail-label">Order ID</span>
            <span class="detail-value">#${orderData.id}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Customer Name</span>
            <span class="detail-value">${orderData.customerName || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Phone Number</span>
            <span class="detail-value">${orderData.phoneNumber || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Delivery Address</span>
            <span class="detail-value">${orderData.address || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Order Date</span>
            <span class="detail-value">${dateStr}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Total Amount</span>
            <span class="detail-value" style="color:var(--royal-gold-dark); font-size:1.2rem;">₹${totalAmount}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Payment Method</span>
            <span class="detail-value">Cash on Delivery</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Status</span>
            <span class="detail-value" style="color:var(--royal-green);">✓ ${orderData.orderStatus || 'PLACED'}</span>
        </div>
    `;
    
    console.log('Order details rendered successfully');
}

// ==================== UTILITIES ====================

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired. Page:', window.location.pathname);
    
    updateCartCount();
    
    if (document.getElementById('productsGrid')) {
        loadProducts();
    }
    
    // Call showOrderSuccess if we're on success page
    if (document.getElementById('orderDetails') && window.location.pathname === '/success') {
        console.log('Success page detected, calling showOrderSuccess()');
        showOrderSuccess();
    }
});