const productData = {
    clothes: [
        { id: 1, name: "T-shirt", price: 20.00, img: "/images/tshirt3.jpg" },
        { id: 2, name: "Jeans", price: 40.00, img: "/images/jeans.avif" },
        { id: 3, name: "Jacket", price: 60.00, img: "/images/jacket.avif" },
        { id: 4, name: "Sweater", price: 35.00, img: "/images/sweater.avif" },
        { id: 5, name: "Dress", price: 50.00, img: "/images/wedding.avif" },
        { id: 6, name: "Shorts", price: 25.00, img: "/images/shorts.avif" },
        { id: 7, name: "Hat", price: 15.00, img: "/images/hat.avif" },
        { id: 8, name: "Scarf", price: 10.00, img: "/images/scarf.avif" },
        { id: 9, name: "Socks", price: 5.00, img: "/images/socks.avif" },
        { id: 10, name: "Shoes", price: 70.00, img: "/images/shoes.avif" }
    ],
    tech: [
        { id: 1, name: "Smartphone", price: 300.00, img: "/images/smartphone.avif" },
        { id: 2, name: "Laptop", price: 1000.00, img: "/images/laptop.avif" },
        { id: 3, name: "Headphones", price: 100.00, img: "/images/headphone.avif" },
        { id: 4, name: "Smartwatch", price: 150.00, img: "/images/smartwatch.avif" },
        { id: 5, name: "Tablet", price: 250.00, img: "/images/tablet.avif" },
        { id: 6, name: "Camera", price: 500.00, img: "/images/camera.avif" },
        { id: 7, name: "Wireless Mouse", price: 20.00, img: "/images/mouse.avif" },
        { id: 8, name: "Keyboard", price: 30.00, img: "/images/keyboard.avif" },
        { id: 9, name: "Bluetooth Speaker", price: 40.00, img: "/images/bluetooth.avif" },
        { id: 10, name: "Power Bank", price: 25.00, img: "/images/powerbank.avif" }
    ],
    medicines: [
        { id: 1, name: "Aspirin", price: 5.00, img: "/images/aspirin.avif" },
        { id: 2, name: "Antibiotics", price: 10.00, img: "/images/Antiobiotics.avif" },
        { id: 3, name: "Cough Syrup", price: 7.00, img: "/images/cough.avif" },
        { id: 4, name: "Pain Reliever", price: 3.00, img: "/images/pain.avif" },
        { id: 5, name: "Vitamins", price: 12.00, img: "/images/vitamins.avif" },
        { id: 6, name: "Cold Medicine", price: 8.00, img: "/images/cold.avif" },
        { id: 7, name: "Bandages", price: 2.00, img: "/images/bandages.avif" },
        { id: 8, name: "First Aid Kit", price: 15.00, img: "/images/firstaid.avif" },
        { id: 9, name: "Inhaler", price: 20.00, img: "/images/Inhaler.avif" },
        { id: 10, name: "Allergy Medicine", price: 6.00, img: "/images/allergy.avif" }
    ],
    cosmetics: [
        { id: 1, name: "Lipstick", price: 10.00, img: "/images/lipstick.avif" },
        { id: 2, name: "Face Cream", price: 20.00, img: "/images/facecream.avif" },
        { id: 3, name: "Perfume", price: 30.00, img: "/images/perfume.avif" },
        { id: 4, name: "Mascara", price: 15.00, img: "/images/mascara.avif" },
        { id: 5, name: "Foundation", price: 25.00, img: "/images/foundation.avif" },
        { id: 6, name: "Blush", price: 12.00, img: "/images/blush.avif" },
        { id: 7, name: "Nail Polish", price: 5.00, img: "/images/nail.avif" },
        { id: 8, name: "Eye Shadow", price: 18.00, img: "/images/shadow.avif" },
        { id: 9, name: "Shampoo", price: 8.00, img: "/images/shampoo.avif" },
        { id: 10, name: "Conditioner", price: 10.00, img: "/images/conditioner.avif" }
    ],
    sports: [
        { id: 1, name: "Football", price: 25.00, img: "/images/football.avif" },
        { id: 2, name: "Tennis Racket", price: 50.00, img: "/images/racket.avif" },
        { id: 3, name: "Basketball", price: 30.00, img: "/images/basketball.avif" },
        { id: 4, name: "Yoga Mat", price: 20.00, img: "/images/yogamat.avif" },
        { id: 5, name: "Dumbbells", price: 35.00, img: "/images/dumbells.avif" },
        { id: 6, name: "Skipping Rope", price: 10.00, img: "/images/skipping.avif" },
        { id: 7, name: "Running Shoes", price: 40.00, img: "/images/running.avif" },
        { id: 8, name: "Tennis Ball", price: 5.00, img: "/images/tennisball.avif" },
        { id: 9, name: "Swimming Goggles", price: 15.00, img: "/images/goggles.avif" },
        { id: 10, name: "Cycling Helmet", price: 45.00, img: "/images/helmet.avif" }
    ],
    books: [
        { id: 1, name: "Hamlet", price: 12.00, img: "/images/hamlet.avif" },
        { id: 2, name: "Bhagvat geeta", price: 15.00, img: "/images/bhagvad.jpg" },
        { id: 3, name: "Science Book", price: 18.00, img: "/images/svience.avif" },
        { id: 4, name: "History Book", price: 20.00, img: "/images/hsitory.avif" },
        { id: 5, name: "Cooking Book", price: 25.00, img: "/images/cooking.avif" },
        { id: 6, name: "Philosophy Book", price: 30.00, img: "/images/philosophy.avif" },
        { id: 7, name: "Art Book", price: 22.00, img: "/images/art.avif" },
        { id: 8, name: "Music Book", price: 28.00, img: "/images/music.avif" },
        { id: 9, name: "Travel Guide", price: 12.00, img: "/images/travel.avif" },
        { id: 10, name: "Biography", price: 18.00, img: "/images/biography.avif" }
    ]
};



function renderCategory(category) {
    const categoryList = document.getElementById(`${category}-list`);
    categoryList.innerHTML = '';
    productData[category].forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
       
        card.innerHTML = `
         <a href="/product/${product.id}" class="product-link">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
          </a>
            <p class="price">$${product.price.toFixed(2)}</p>
         
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        categoryList.appendChild(card);
    });
}

let cart = [];

function addToCart(productId) {
    const product = Object.values(productData).flat().find(p => p.id === productId);
    if (!product) return;

    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // If user is logged in, sync with backend
    fetch('/add-to-cart', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ productId })
    });
}


function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
}

Object.keys(productData).forEach(category => renderCategory(category));



function storeSearchTerm() {
  const input = document.getElementById('search-input');
  const term = input.value.trim();
  if (!term) return;

  let searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');

  // Avoid duplicates
  searches = searches.filter(t => t !== term);
  searches.unshift(term);

  // Limit to 5 recent searches
  if (searches.length > 5) searches.pop();

  localStorage.setItem('recentSearches', JSON.stringify(searches));
}

function showRecentSearches() {
  const input = document.getElementById('search-input');
  const list = document.getElementById('recent-searches');
  const query = input.value.trim().toLowerCase();
  const searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');

  // Filter based on input
  const filtered = searches.filter(term => term.toLowerCase().includes(query));

  if (filtered.length === 0) {
    list.style.display = 'none';
    return;
  }

  list.innerHTML = '';
  filtered.forEach(term => {
    const li = document.createElement('li');
    li.textContent = term;
    li.onclick = () => {
      input.value = term;
      list.style.display = 'none';
    };
    list.appendChild(li);
  });

  list.style.display = 'block';
}

// Hide dropdown if clicked elsewhere
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-bar-container')) {
    document.getElementById('recent-searches').style.display = 'none';
  }
});



