const products = [
  { id: 1, name: 'Vigan Bagnet', price: 350, category: 'original', img: 'img/bagnet.jpg', category: 'featured'},
  { id: 2, name: 'Bagnet Meal', price: 150, category: 'meal', img: 'img/bagnet-meal.jpg',category: 'tipid' },
  { id: 3, name: 'Vigan Longganisa', price: 180, category: 'original', img: 'img/longganisa.jpg', category: 'featured'},
  { id: 4, name: 'Longganisa Meal', price: 120, category: 'meal', img: 'img/longganisa-meal.jpg',category: 'tipid' },
  { id: 5, name: 'Smoked Fish', price: 150, category: 'original', img: 'img/smokedfish.jpg', category: 'featured' },
  { id: 6, name: 'Smoked Fish Meal', price: 110, category: 'meal', img: 'img/smoked-meal.jpg',category: 'tipid' },
  { id: 7, name: 'Ilocos Empanada', price: 60, category: 'snack', img: 'img/empanada.jpg', category: 'featured' },
  { id: 8, name: 'Special Empanada', price: 100, category: 'meal', img: 'img/empanada-meal.jpg',category: 'tipid' },
  { id: 9, name: 'Pinakbet Ilocano', price: 120, category: 'original', img: 'img/pinakbet.jpg', category: 'featured' },
  { id: 10, name: 'Pinakbet Meal', price: 140, category: 'meal', img: 'img/pinakbet-meal.jpg',category: 'tipid' }
];

const categoryTitles = {
    featured: "Featured Products",
    new: "New Products",
    tipid: "Meals"
};

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart icon and persist cart
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = cart.length;
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;

    // Style
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)'; // center horizontally
    notification.style.padding = '12px 25px';
    notification.style.borderRadius = '8px';
    notification.style.color = 'white';
    notification.style.fontWeight = 'bold';
    notification.style.fontSize = '1rem';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s, transform 0.3s';

    // Background color
    notification.style.backgroundColor = type === 'success' ? '#DC143C' : '#B22222';

    document.body.appendChild(notification);

    // Fade in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Remove after 2 seconds with fade out
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-10px)';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 2000);
}

// Render products on main page
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

    const container = document.getElementById('product-container');

    // Group products by category
    const categories = {};
    products.forEach(p => {
        if (!categories[p.category]) categories[p.category] = [];
        categories[p.category].push(p);
    });

    // Display categories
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

    // Initialize cart icon
    updateCartCount();
});

// Filter products by search input
const searchBar = document.getElementById('search-bar');
if (searchBar) {
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        // Select all category sections
        const categories = document.querySelectorAll('.product-grid');
        categories.forEach(grid => {
            let visibleProducts = 0;

            // Check each product in this category
            const cards = grid.querySelectorAll('.product-card');
            cards.forEach(card => {
                const name = card.querySelector('h3').textContent.toLowerCase();
                if (name.includes(searchTerm)) {
                    card.style.display = 'block';
                    visibleProducts++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Hide category title if no products are visible
            const categoryTitle = grid.previousElementSibling; // assumes <h2> is just before grid
            if (visibleProducts === 0) {
                categoryTitle.style.display = 'none';
            } else {
                categoryTitle.style.display = 'block';
            }
        });
    });
}


