const productData = {
    clothes: [
        { id: 1, name: "T-shirt", price: 20.00, img: "tshirt3.jpg" },
        { id: 2, name: "Jeans", price: 40.00, img: "jeans.avif" },
        { id: 3, name: "Jacket", price: 60.00, img: "jacket.avif" },
        { id: 4, name: "Sweater", price: 35.00, img: "sweater.avif" },
        { id: 5, name: "Dress", price: 50.00, img: "wedding.avif" },
        { id: 6, name: "Shorts", price: 25.00, img: "shorts.avif" },
        { id: 7, name: "Hat", price: 15.00, img: "hat.avif" },
        { id: 8, name: "Scarf", price: 10.00, img: "scarf.avif" },
        { id: 9, name: "Socks", price: 5.00, img: "socks.avif" },
        { id: 10, name: "Shoes", price: 70.00, img: "shoes.avif" }
    ],
    tech: [
        { id: 1, name: "Smartphone", price: 300.00, img: "smartphone.avif" },
        { id: 2, name: "Laptop", price: 1000.00, img: "laptop.avif" },
        { id: 3, name: "Headphones", price: 100.00, img: "headphone.avif" },
        { id: 4, name: "Smartwatch", price: 150.00, img: "smartwatch.avif" },
        { id: 5, name: "Tablet", price: 250.00, img: "tablet.avif" },
        { id: 6, name: "Camera", price: 500.00, img: "camera.avif" },
        { id: 7, name: "Wireless Mouse", price: 20.00, img: "mouse.avif" },
        { id: 8, name: "Keyboard", price: 30.00, img: "keyboard.avif" },
        { id: 9, name: "Bluetooth Speaker", price: 40.00, img: "bluetooth.avif" },
        { id: 10, name: "Power Bank", price: 25.00, img: "powerbank.avif" }
    ],
    medicines: [
        { id: 1, name: "Aspirin", price: 5.00, img: "aspirin.avif" },
        { id: 2, name: "Antibiotics", price: 10.00, img: "Antiobiotics.avif" },
        { id: 3, name: "Cough Syrup", price: 7.00, img: "cough.avif" },
        { id: 4, name: "Pain Reliever", price: 3.00, img: "pain.avif" },
        { id: 5, name: "Vitamins", price: 12.00, img: "vitamins.avif" },
        { id: 6, name: "Cold Medicine", price: 8.00, img: "cold.avif" },
        { id: 7, name: "Bandages", price: 2.00, img: "bandages.avif" },
        { id: 8, name: "First Aid Kit", price: 15.00, img: "firstaid.avif" },
        { id: 9, name: "Inhaler", price: 20.00, img: "Inhaler.avif" },
        { id: 10, name: "Allergy Medicine", price: 6.00, img: "allergy.avif" }
    ],
    cosmetics: [
        { id: 1, name: "Lipstick", price: 10.00, img: "lipstick.avif" },
        { id: 2, name: "Face Cream", price: 20.00, img: "facecream.avif" },
        { id: 3, name: "Perfume", price: 30.00, img: "perfume.avif" },
        { id: 4, name: "Mascara", price: 15.00, img: "mascara.avif" },
        { id: 5, name: "Foundation", price: 25.00, img: "foundation.avif" },
        { id: 6, name: "Blush", price: 12.00, img: "blush.avif" },
        { id: 7, name: "Nail Polish", price: 5.00, img: "nail.avif" },
        { id: 8, name: "Eye Shadow", price: 18.00, img: "shadow.avif" },
        { id: 9, name: "Shampoo", price: 8.00, img: "shampoo.avif" },
        { id: 10, name: "Conditioner", price: 10.00, img: "conditioner.avif" }
    ],
    sports: [
        { id: 1, name: "Football", price: 25.00, img: "football.avif" },
        { id: 2, name: "Tennis Racket", price: 50.00, img: "racket.avif" },
        { id: 3, name: "Basketball", price: 30.00, img: "basketball.avif" },
        { id: 4, name: "Yoga Mat", price: 20.00, img: "yogamat.avif" },
        { id: 5, name: "Dumbbells", price: 35.00, img: "dumbells.avif" },
        { id: 6, name: "Skipping Rope", price: 10.00, img: "skipping.avif" },
        { id: 7, name: "Running Shoes", price: 40.00, img: "running.avif" },
        { id: 8, name: "Tennis Ball", price: 5.00, img: "tennisball.avif" },
        { id: 9, name: "Swimming Goggles", price: 15.00, img: "goggles.avif" },
        { id: 10, name: "Cycling Helmet", price: 45.00, img: "helmet.avif" }
    ],
    books: [
        { id: 1, name: "Hamlet", price: 12.00, img: "hamlet.avif" },
        { id: 2, name: "Bhagvat geeta", price: 15.00, img: "bhagvad.jpg" },
        { id: 3, name: "Science Book", price: 18.00, img: "svience.avif" },
        { id: 4, name: "History Book", price: 20.00, img: "hsitory.avif" },
        { id: 5, name: "Cooking Book", price: 25.00, img: "cooking.avif" },
        { id: 6, name: "Philosophy Book", price: 30.00, img: "philosophy.avif" },
        { id: 7, name: "Art Book", price: 22.00, img: "art.avif" },
        { id: 8, name: "Music Book", price: 28.00, img: "music.avif" },
        { id: 9, name: "Travel Guide", price: 12.00, img: "travel.avif" },
        { id: 10, name: "Biography", price: 18.00, img: "biography.avif" }
    ]
};

function renderCategory(category) {
    const categoryList = document.getElementById(`${category}-list`);
    categoryList.innerHTML = '';
    productData[category].forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        categoryList.appendChild(card);
    });
}

let cart = [];

function addToCart(productId) {
    const product = Object.values(productData).flat().find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
}

Object.keys(productData).forEach(category => renderCategory(category));


