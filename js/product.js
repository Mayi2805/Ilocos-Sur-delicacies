// ============================
// Sample product data
// ============================
const products = [
    // ILOCOS DELICACIES
    { id: 1, name: "Bagnet", price: 450, img: "img/bagnet.jpg", category: "delicacies" },
    { id: 2, name: "Empanada (Vigan)", price: 60, img: "img/empanada.jpg", category: "delicacies" },
    { id: 3, name: "Longganisa (Vigan)", price: 220, img: "img/longganisa.jpg", category: "delicacies" },
    { id: 4, name: "Dinardaraan (Ilocano Dinuguan)", price: 120, img: "img/dinardaraan.jpg", category: "delicacies" },
    { id: 13, name: "Okoy (Shrimp Fritters)", price: 50, img: "img/okoy.jpg", category: "delicacies" },
    { id: 14, name: "Tinubong", price: 180, img: "img/tinubong.jpg", category: "delicacies" },
    { id: 15, name: "Crispy Bagis (Crispy Pork Bits)", price: 120, img: "img/bagis.jpg", category: "delicacies" },
    { id: 31, name: "Paksiw na Bangus (Ilocano Style)", price: 140, img: "img/paksiw.jpg", category: "delicacies" },
    { id: 41, name: "Dinakdakan", price: 160, img: "img/dinakdakan.jpg", category: "delicacies" },
    { id: 42, name: "Pinakbet Ilocano", price: 120, img: "img/pinakbet.jpg", category: "delicacies" },

    // ILOCOS DRINKS
    { id: 5, name: "Fresh Sugarcane Juice", price: 40, img: "img/sugarcane.jpg", category: "drinks" },
    { id: 6, name: "Calamansi Juice", price: 35, img: "img/calamansi.jpg", category: "drinks" },
    { id: 8, name: "Iced Salabat", price: 30, img: "img/salabat.jpg", category: "drinks" },
    { id: 17, name: "Sago’t Gulaman", price: 25, img: "img/sagotgulaman.jpg", category: "drinks" },
    { id: 18, name: "Mineral Water", price: 20, img: "img/water.jpg", category: "drinks" },
    { id: 19, name: "Buko Juice", price: 40, img: "img/buko.jpg", category: "drinks" },
    { id: 20, name: "Fresh Melon Juice", price: 35, img: "img/melon.jpg", category: "drinks" },
    { id: 34, name: "Mango Shake (Ilocos Carabao Mango)", price: 70, img: "img/mangoshake.jpg", category: "drinks" },
    { id: 35, name: "Strawberry Milk (La Union)", price: 75, img: "img/strawberrymilk.jpg", category: "drinks" },

    // ILOCOS MEALS
    { id: 9, name: "Poqui-Poqui Meal", price: 120, img: "img/poquipoqui.jpg", category: "meals" },
    { id: 10, name: "Bagnet Rice Meal", price: 180, img: "img/bagnet-meal.jpg", category: "meals" },
    { id: 11, name: "Dinengdeng Meal", price: 140, img: "img/dinengdeng.jpg", category: "meals" },
    { id: 12, name: "Vigan Longganisa Rice Meal", price: 150, img: "img/longganisa-meal.jpg", category: "meals" },
    { id: 21, name: "Pinapaitan Meal", price: 140, img: "img/pinapaitan.jpg", category: "meals" },
    { id: 22, name: "Lomi Ilocano", price: 90, img: "img/lomi.jpg", category: "meals" },
    { id: 32, name: "Igado Meal", price: 150, img: "img/igado.jpg", category: "meals" },
];

const categoryTitles = {
    delicacies: "Famous Ilocos Delicacies",
    drinks: "Refreshing Ilocano Drinks",
    meals: "Authentic Ilocano Meals"
};

// ============================
// Cart
// ============================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = cart.length;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');
}


// ============================
// Notifications
// ============================
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 12px 25px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        font-size: 1rem;
        z-index: 10000;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        opacity: 0;
        transition: opacity 0.3s, transform 0.3s;
        background-color: ${type === 'success' ? '#DC143C' : '#B22222'};
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-10px)';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 2000);
}

// ============================
// Render Products
// ============================
// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
     const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
    // ============================
    // Render Products
    // ============================
    const container = document.getElementById('product-container');

    const categories = {};
    products.forEach(p => {
        if (!categories[p.category]) categories[p.category] = [];
        categories[p.category].push(p);
    });

    Object.keys(categories).forEach(category => {
        const title = document.createElement('h2');
        title.className = 'category-title';
        title.textContent = categoryTitles[category];
        container.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'product-grid';

        categories[category].forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">Php ${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            `;
            grid.appendChild(card);
        });

        container.appendChild(grid);
    });

    // ============================
    // Cart count
    // ============================
    updateCartCount();

    // ============================
    // Search Filter
    // ============================
    const searchBar = document.getElementById('search-bar');
    if (searchBar) {
        searchBar.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const grids = document.querySelectorAll('.product-grid');

            grids.forEach(grid => {
                let visible = 0;
                const cards = grid.querySelectorAll('.product-card');
                cards.forEach(card => {
                    const name = card.querySelector('h3').textContent.toLowerCase();
                    if (name.includes(term)) {
                        card.style.display = 'block';
                        visible++;
                    } else {
                        card.style.display = 'none';
                    }
                });
                const title = grid.previousElementSibling;
                title.style.display = visible === 0 ? 'none' : 'block';
            });
        });
    }
});

