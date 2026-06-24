const API_BASE = '/api';

async function loadDashboard() {
    try {
        const prodResponse = await fetch(API_BASE + '/products');
        const prodResult = await prodResponse.json();
        if (prodResult.success) {
            document.getElementById('totalProducts').textContent = prodResult.data.length;
        }
        
        const orderResponse = await fetch(API_BASE + '/orders');
        const orderResult = await orderResponse.json();
        if (orderResult.success) {
            const orders = orderResult.data;
            document.getElementById('totalOrders').textContent = orders.length;
            
            const revenue = orders.reduce((sum, o) => sum + parseFloat(o.totalAmount || 0), 0);
            document.getElementById('totalRevenue').textContent = '₹' + revenue.toFixed(2);
            
            displayRecentOrders(orders.slice(0, 5));
        }
    } catch (error) {
        console.error('Dashboard error:', error);
    }
}

function displayRecentOrders(orders) {
    const container = document.getElementById('recentOrders');
    if (!container) return;
    
    if (orders.length === 0) {
        container.innerHTML = '<p style="color:#666;">No orders yet.</p>';
        return;
    }
    
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(o => `
                    <tr>
                        <td>#${o.id}</td>
                        <td>${o.customerName}</td>
                        <td>${o.phoneNumber}</td>
                        <td>₹${o.totalAmount}</td>
                        <td>${new Date(o.orderDate).toLocaleDateString()}</td>
                        <td><span style="color:${o.orderStatus === 'PLACED' ? 'var(--royal-green)' : '#666'};">${o.orderStatus}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function loadProducts() {
    try {
        const response = await fetch(API_BASE + '/products');
        const result = await response.json();
        
        if (result.success) {
            displayProductsTable(result.data);
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayProductsTable(products) {
    const container = document.getElementById('productsTable');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<p style="color:#666; padding:20px;">No products found. Add your first product!</p>';
        return;
    }
    
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${products.map(p => `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.name}</td>
                        <td>${p.category || '-'}</td>
                        <td>₹${p.price}</td>
                        <td>${p.isAvailable ? '✅ Active' : '❌ Inactive'}</td>
                        <td>
                            <button class="admin-btn btn-edit" onclick="editProduct(${p.id})">Edit</button>
                            <button class="admin-btn btn-delete" onclick="deleteProduct(${p.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

let editingProductId = null;

function openProductModal() {
    editingProductId = null;
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productModal').classList.add('active');
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    editingProductId = null;
}

async function editProduct(id) {
    try {
        const response = await fetch(API_BASE + '/products/' + id);
        const result = await response.json();
        
        if (result.success) {
            const p = result.data;
            editingProductId = id;
            document.getElementById('modalTitle').textContent = 'Edit Product';
            document.getElementById('prodName').value = p.name;
            document.getElementById('prodDesc').value = p.description || '';
            document.getElementById('prodPrice').value = p.price;
            document.getElementById('prodDelivery').value = p.deliveryPrice || '';
            document.getElementById('prodCategory').value = p.category || '';
            document.getElementById('prodImage').value = p.imageUrl || '';
            document.getElementById('productModal').classList.add('active');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to load product details');
    }
}

async function saveProduct(event) {
    event.preventDefault();
    
    const product = {
        name: document.getElementById('prodName').value.trim(),
        description: document.getElementById('prodDesc').value.trim(),
        price: parseFloat(document.getElementById('prodPrice').value),
        deliveryPrice: parseFloat(document.getElementById('prodDelivery').value) || 0,
        category: document.getElementById('prodCategory').value.trim(),
        imageUrl: document.getElementById('prodImage').value.trim(),
        isAvailable: true
    };
    
    try {
        const url = editingProductId 
            ? API_BASE + '/products/' + editingProductId 
            : API_BASE + '/products';
        const method = editingProductId ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        
        const result = await response.json();
        
        if (result.success) {
            closeModal();
            loadProducts();
            alert('Product saved successfully!');
        } else {
            alert(result.message || 'Failed to save product');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please try again.');
    }
}

async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
        const response = await fetch(API_BASE + '/products/' + id, { method: 'DELETE' });
        const result = await response.json();
        
        if (result.success) {
            loadProducts();
            alert('Product deleted!');
        } else {
            alert(result.message || 'Failed to delete');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please try again.');
    }
}

async function loadOrders() {
    try {
        const response = await fetch(API_BASE + '/orders');
        const result = await response.json();
        
        if (result.success) {
            displayOrdersTable(result.data);
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayOrdersTable(orders) {
    const container = document.getElementById('ordersTable');
    if (!container) return;
    
    if (orders.length === 0) {
        container.innerHTML = '<p style="color:#666; padding:20px;">No orders yet.</p>';
        return;
    }
    
    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(o => `
                    <tr>
                        <td>#${o.id}</td>
                        <td>${o.customerName}</td>
                        <td>${o.phoneNumber}</td>
                        <td>${o.address.substring(0, 30)}${o.address.length > 30 ? '...' : ''}</td>
                        <td>${o.orderItems ? o.orderItems.length : 0} items</td>
                        <td>₹${o.totalAmount}</td>
                        <td>${new Date(o.orderDate).toLocaleString()}</td>
                        <td>${o.orderStatus}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}