const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const actualPage = currentPage === '' ? 'index.html' : currentPage;
const isAuthPage = actualPage.includes('login.html') || actualPage.includes('signup.html');
const sessionUser = localStorage.getItem('steak_user');

// No auto-redirect to login here. Users can browse landing page freely.

// Initialize cart from localStorage if exists
let cart = JSON.parse(localStorage.getItem('steakhouse_cart')) || [];

// --- MENU DATA ---
const menuData = [
    // Pizzas
    { id: '1', name: 'Margherita Pizza', price: 149, category: 'Pizza', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80' },
    { id: '2', name: 'Farmhouse Pizza', price: 199, category: 'Pizza', img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80' },
    { id: '3', name: 'Chicken Pizza', price: 249, category: 'Pizza', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80' },
    // Biryanis
    { id: '4', name: 'Chicken Biryani', price: 199, category: 'Biryani', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80' },
    { id: '5', name: 'Mutton Biryani', price: 249, category: 'Biryani', img: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80' },
    { id: '6', name: 'Veg Biryani', price: 149, category: 'Biryani', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80' },
    // Burgers
    { id: '7', name: 'Veg Burger', price: 99, category: 'Burger', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80' },
    { id: '8', name: 'Chicken Burger', price: 149, category: 'Burger', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80' },
    { id: '9', name: 'Cheese Burger', price: 179, category: 'Burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
    // Shawarmas
    { id: '10', name: 'Chicken Shawarma', price: 120, category: 'Shawarma', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80' },
    { id: '11', name: 'Special Shawarma', price: 150, category: 'Shawarma', img: 'https://images.unsplash.com/photo-1619881589316-56c7f9e6141a?auto=format&fit=crop&w=800&q=80' },
    // Fish
    { id: '12', name: 'Fish Fry', price: 180, category: 'Fish', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80' },
    { id: '13', name: 'Fish Curry', price: 220, category: 'Fish', img: 'https://images.unsplash.com/photo-1601314002592-b8734bca6604?auto=format&fit=crop&w=800&q=80' },
    // Sandwiches
    { id: '14', name: 'Veg Sandwich', price: 80, category: 'Sandwich', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80' },
    { id: '15', name: 'Grilled Sandwich', price: 120, category: 'Sandwich', img: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=80' }
];

function scrollToMenu() {
    const menuArea = document.getElementById('menu-area');
    if (menuArea) {
        menuArea.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = 'index.html#menu-area';
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const getStartedBtn = document.getElementById('landing-get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    const landingLoginBtn = document.getElementById('landing-login-btn');
    if (landingLoginBtn) {
        landingLoginBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    // --- AUTHENTICATION DOM LOGIC ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const storedUsers = JSON.parse(localStorage.getItem('steak_users') || '{}');
            if (storedUsers[email]) {
                localStorage.setItem('steak_user', email);
                window.location.href = 'menu.html';
            } else {
                alert("Account not found. Please sign up first!");
            }
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signup-email').value;
            const name = document.getElementById('signup-name').value;
            const storedUsers = JSON.parse(localStorage.getItem('steak_users') || '{}');
            storedUsers[email] = { name: name };
            localStorage.setItem('steak_users', JSON.stringify(storedUsers));
            alert("Account created successfully! Please log in.");
            window.location.href = 'login.html';
        });
    }

    const logoutBtns = document.querySelectorAll('.logout-btn');
    logoutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            localStorage.removeItem('steak_user');
            window.location.href = 'login.html';
        });
    });

    // --- DYNAMIC MENU LOGIC ---
    const menuGridContainer = document.getElementById('menu-grid-container');
    if (menuGridContainer) {
        renderMenuItems(menuData); // Initially render all

        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                const filterVal = e.target.getAttribute('data-filter');
                let filteredData = [];

                if (filterVal === 'under200') {
                    filteredData = menuData.filter(item => item.price < 200);
                } else if (filterVal === 'under250') {
                    filteredData = menuData.filter(item => item.price < 250);
                } else if (filterVal === 'all') {
                    filteredData = menuData;
                } else {
                    filteredData = menuData.filter(item => item.category === filterVal);
                }

                // Render with smooth animation class
                menuGridContainer.classList.remove('fade-in-scroll');
                menuGridContainer.classList.add('fade-in-quick');
                
                // Allow CSS reflow to re-trigger animation
                void menuGridContainer.offsetWidth; 

                renderMenuItems(filteredData);
            });
        });
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn && !document.getElementById('checkout-form')) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            }
        });
    }

    if (document.getElementById('cart-items')) {
        renderCart();
    }

    // --- CHECKOUT LOGIC ---
    const checkoutItemsContainer = document.getElementById('checkout-items');
    if (checkoutItemsContainer) {
        renderCheckoutCart();

        const checkoutForm = document.getElementById('checkout-form');
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cart.length > 0) {
                localStorage.removeItem('steakhouse_cart');
                cart = [];
                window.location.href = 'success.html';
            } else {
                alert("Your cart is empty!");
            }
        });
    }
});

function renderMenuItems(itemsToRender) {
    const grid = document.getElementById('menu-grid-container');
    grid.innerHTML = ''; // Clear previous

    if (itemsToRender.length === 0) {
        grid.innerHTML = '<p style="color:var(--text-secondary); width: 100%; grid-column: 1/-1;">No items found securely in this category.</p>';
        return;
    }

    // SCROLL REVEAL OBSERVER FOR DYNAMIC ITEMS
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
            }
        });
    }, { threshold: 0.1 });

    itemsToRender.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'menu-card';
        div.setAttribute('data-id', item.id);
        div.setAttribute('data-name', item.name);
        div.setAttribute('data-price', item.price);
        div.style.animationDelay = `${(index % 6) * 0.15}s`;

        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p class="price">₹ ${item.price}</p>
                <button class="add-to-cart-btn">Add to Cart</button>
            </div>
        `;
        
        // Setup internal bind
        const addBtn = div.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', (e) => {
            handleAddToCartAnimation(e, div, item.id, item.name, item.price);
        });

        grid.appendChild(div);
        observer.observe(div);
    });
}

function handleAddToCartAnimation(e, cardElement, id, name, price) {
    const btn = e.target;
    // Fly to cart animation
    const img = cardElement.querySelector('img');
    const cartBadge = document.getElementById('cart-count');
    
    if (img && cartBadge) {
        const flyingImg = img.cloneNode();
        const imgRect = img.getBoundingClientRect();
        const cartRect = cartBadge.getBoundingClientRect();
        
        flyingImg.style.position = 'fixed';
        flyingImg.style.top = `${imgRect.top}px`;
        flyingImg.style.left = `${imgRect.left}px`;
        flyingImg.style.width = `${imgRect.width}px`;
        flyingImg.style.height = `${imgRect.height}px`;
        flyingImg.style.borderRadius = '50%';
        flyingImg.style.objectFit = 'cover';
        flyingImg.style.zIndex = '9999';
        flyingImg.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        flyingImg.style.pointerEvents = 'none';
        
        document.body.appendChild(flyingImg);
        
        // Trigger DOM reflow
        void flyingImg.offsetWidth;
        
        flyingImg.style.top = `${cartRect.top}px`;
        flyingImg.style.left = `${cartRect.left}px`;
        flyingImg.style.width = '20px';
        flyingImg.style.height = '20px';
        flyingImg.style.opacity = '0';
        
        setTimeout(() => {
            flyingImg.remove();
            addToCart(id, name, price);
            
            if(cartBadge) {
              cartBadge.classList.add('shake-anim');
              setTimeout(() => cartBadge.classList.remove('shake-anim'), 300);
            }
        }, 800);
    } else {
        addToCart(id, name, price);
    }
    
    const originalText = btn.innerText;
    btn.innerText = 'Added ✓';
    btn.style.background = 'var(--text-primary)';
    btn.style.color = 'var(--bg-darker)';
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = '';
        btn.style.color = '';
    }, 800);
}

function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    saveCart();
    renderCart();
}

function updateQuantity(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    saveCart();
    if (document.getElementById('cart-items')) renderCart();
    if (document.getElementById('checkout-items')) renderCheckoutCart();
}

function saveCart() {
    localStorage.setItem('steakhouse_cart', JSON.stringify(cart));
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    cartItemsContainer.innerHTML = '';
    let totalItems = 0;
    let totalPrice = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty text-center" id="cart-empty">Your cart is empty.</div>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += (item.price * item.quantity);
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-price">₹ ${item.price}</span>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }
    if(cartCount) cartCount.innerText = totalItems;
    if(cartTotal) cartTotal.innerText = `₹ ${totalPrice.toLocaleString('en-IN')}`;
    
    const dashCartCount = document.getElementById('dash-cart-count');
    if(dashCartCount) dashCartCount.innerText = totalItems;
}

function renderCheckoutCart() {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    if (!checkoutItemsContainer) return;
    
    checkoutItemsContainer.innerHTML = '';
    let totalPrice = 0;
    
    if (cart.length === 0) {
        checkoutItemsContainer.innerHTML = '<div class="cart-empty text-center">Your cart is empty.</div>';
        checkoutTotal.innerText = `₹ 0`;
        return;
    } 

    cart.forEach(item => {
        totalPrice += (item.price * item.quantity);
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name} <span style="color:var(--text-secondary); font-size:0.8rem">x${item.quantity}</span></h4>
            </div>
            <div class="cart-item-actions">
                <span class="cart-price font-bold" style="font-size: 1.1rem;">₹ ${item.price * item.quantity}</span>
            </div>
        `;
        checkoutItemsContainer.appendChild(itemElement);
    });
    
    checkoutTotal.innerText = `₹ ${totalPrice.toLocaleString('en-IN')}`;
}
