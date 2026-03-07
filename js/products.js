const products = [
    {
        id: 1,
        name: "iPhone 13",
        price: 50000,
        category: "Smartphones",
        image: "assets/products/iphone13.jpg"
    },
    {
        id: 2,
        name: "Samsung Galaxy S21",
        price: 45000,
        category: "Smartphones",
        image: "assets/products/galaxy-s21.jpg"
    },
    {
        id: 3,
        name: "Google Pixel 6",
        price: 40000,
        category: "Smartphones",
        image: "assets/products/pixel6.jpg"
    },
    {
        id: 4,
        name: "OnePlus 9",
        price: 35000,
        category: "Smartphones",
        image: "assets/products/oneplus9.jpg"
    },
    {
        id: 5,
        name: "Fast Charger 18W",
        price: 1500,
        category: "Chargers",
        image: "assets/products/fast-charger.jpg"
    },
    {
        id: 6,
        name: "Wireless Charger",
        price: 2500,
        category: "Chargers",
        image: "assets/products/wireless-charger.jpg"
    },
    {
        id: 7,
        name: "Apple EarPods",
        price: 3000,
        category: "Earphones",
        image: "assets/products/earpods.jpg"
    },
    {
        id: 8,
        name: "Sony WH-1000XM4",
        price: 25000,
        category: "Headphones",
        image: "assets/products/sony-headphones.jpg"
    },
    {
        id: 9,
        name: "JBL GO 3",
        price: 4000,
        category: "Headphones",
        image: "assets/products/jbl-go3.jpg"
    },
    {
        id: 10,
        name: "Power Bank 10000mAh",
        price: 2000,
        category: "Power Banks",
        image: "assets/products/power-bank.jpg"
    },
    {
        id: 11,
        name: "iPhone Case",
        price: 1000,
        category: "Phone Cases",
        image: "assets/products/iphone-case.jpg"
    },
    {
        id: 12,
        name: "Samsung Case",
        price: 800,
        category: "Phone Cases",
        image: "assets/products/samsung-case.jpg"
    },
    {
        id: 13,
        name: "Apple Watch Series 7",
        price: 35000,
        category: "Smart Watches",
        image: "assets/products/apple-watch.jpg"
    },
    {
        id: 14,
        name: "Samsung Galaxy Watch",
        price: 20000,
        category: "Smart Watches",
        image: "assets/products/galaxy-watch.jpg"
    },
    {
        id: 15,
        name: "Bluetooth Speaker",
        price: 5000,
        category: "Gadgets",
        image: "assets/products/bluetooth-speaker.jpg"
    },
    {
        id: 16,
        name: "Smart Home Hub",
        price: 8000,
        category: "Gadgets",
        image: "assets/products/smart-hub.jpg"
    }
];

// Function to display products
function displayProducts(productsToShow, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">KSh ${product.price.toLocaleString()}</p>
            <div class="product-actions">
                <button class="btn small add-to-cart" data-id="${product.id}">Add to Cart</button>
                <a href="https://wa.me/254727416640?text=Hello%20Mobifix%20Tech%20Hub%2C%20I%20want%20to%20order%3A%20${encodeURIComponent(product.name)}%20%E2%80%93%20Price%3A%20KSh%20${product.price}" class="btn small secondary">Order Now</a>
            </div>
        `;
        container.appendChild(productCard);
    });

    // Add event listeners for add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
}

// Function to get featured products (first 4)
function getFeaturedProducts() {
    return products.slice(0, 4);
}

// Function to filter products by category
function filterProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

// Function to search products
function searchProducts(query) {
    return products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
}