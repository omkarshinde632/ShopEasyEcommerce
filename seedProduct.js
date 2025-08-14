const mysql = require('mysql2');

// ✅ 1. Connect to your MySQL database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'shop',
  password: 'angraajkarna'
});

// ✅ 2. Full product data (from script.js)
const productData = {
  clothes: [
    { name: "T-shirt", price: 20.00, image_url: "tshirt3.jpg" },
    { name: "Jeans", price: 40.00, image_url: "jeans.avif" },
    { name: "Jacket", price: 60.00, image_url: "jacket.avif" },
    { name: "Sweater", price: 35.00, image_url: "sweater.avif" },
    { name: "Dress", price: 50.00, image_url: "wedding.avif" },
    { name: "Shorts", price: 25.00, image_url: "shorts.avif" },
    { name: "Hat", price: 15.00, image_url: "hat.avif" },
    { name: "Scarf", price: 10.00, image_url: "scarf.avif" },
    { name: "Socks", price: 5.00, image_url: "socks.avif" },
    { name: "Shoes", price: 70.00, image_url: "shoes.avif" }
  ],
  tech: [
    { name: "Smartphone", price: 300.00, image_url: "smartphone.avif" },
    { name: "Laptop", price: 1000.00, image_url: "laptop.avif" },
    { name: "Headphones", price: 100.00, image_url: "headphone.avif" },
    { name: "Smartwatch", price: 150.00, image_url: "smartwatch.avif" },
    { name: "Tablet", price: 250.00, image_url: "tablet.avif" },
    { name: "Camera", price: 500.00, image_url: "camera.avif" },
    { name: "Wireless Mouse", price: 20.00, image_url: "mouse.avif" },
    { name: "Keyboard", price: 30.00, image_url: "keyboard.avif" },
    { name: "Bluetooth Speaker", price: 40.00, image_url: "bluetooth.avif" },
    { name: "Power Bank", price: 25.00, image_url: "powerbank.avif" }
  ],
  medicines: [
    { name: "Aspirin", price: 5.00, image_url: "aspirin.avif" },
    { name: "Antibiotics", price: 10.00, image_url: "Antiobiotics.avif" },
    { name: "Cough Syrup", price: 7.00, image_url: "cough.avif" },
    { name: "Pain Reliever", price: 3.00, image_url: "pain.avif" },
    { name: "Vitamins", price: 12.00, image_url: "vitamins.avif" },
    { name: "Cold Medicine", price: 8.00, image_url: "cold.avif" },
    { name: "Bandages", price: 2.00, image_url: "bandages.avif" },
    { name: "First Aid Kit", price: 15.00, image_url: "firstaid.avif" },
    { name: "Inhaler", price: 20.00, image_url: "Inhaler.avif" },
    { name: "Allergy Medicine", price: 6.00, image_url: "allergy.avif" }
  ],
  cosmetics: [
    { name: "Lipstick", price: 10.00, image_url: "lipstick.avif" },
    { name: "Face Cream", price: 20.00, image_url: "facecream.avif" },
    { name: "Perfume", price: 30.00, image_url: "perfume.avif" },
    { name: "Mascara", price: 15.00, image_url: "mascara.avif" },
    { name: "Foundation", price: 25.00, image_url: "foundation.avif" },
    { name: "Blush", price: 12.00, image_url: "blush.avif" },
    { name: "Nail Polish", price: 5.00, image_url: "nail.avif" },
    { name: "Eye Shadow", price: 18.00, image_url: "shadow.avif" },
    { name: "Shampoo", price: 8.00, image_url: "shampoo.avif" },
    { name: "Conditioner", price: 10.00, image_url: "conditioner.avif" }
  ],
  sports: [
    { name: "Football", price: 25.00, image_url: "football.avif" },
    { name: "Tennis Racket", price: 50.00, image_url: "racket.avif" },
    { name: "Basketball", price: 30.00, image_url: "basketball.avif" },
    { name: "Yoga Mat", price: 20.00, image_url: "yogamat.avif" },
    { name: "Dumbbells", price: 35.00, image_url: "dumbells.avif" },
    { name: "Skipping Rope", price: 10.00, image_url: "skipping.avif" },
    { name: "Running Shoes", price: 40.00, image_url: "running.avif" },
    { name: "Tennis Ball", price: 5.00, image_url: "tennisball.avif" },
    { name: "Swimming Goggles", price: 15.00, image_url: "goggles.avif" },
    { name: "Cycling Helmet", price: 45.00, image_url: "helmet.avif" }
  ],
  books: [
    { name: "Hamlet", price: 12.00, image_url: "hamlet.avif" },
    { name: "Bhagvat geeta", price: 15.00, image_url: "bhagvad.jpg" },
    { name: "Science Book", price: 18.00, image_url: "svience.avif" },
    { name: "History Book", price: 20.00, image_url: "hsitory.avif" },
    { name: "Cooking Book", price: 25.00, image_url: "cooking.avif" },
    { name: "Philosophy Book", price: 30.00, image_url: "philosophy.avif" },
    { name: "Art Book", price: 22.00, image_url: "art.avif" },
    { name: "Music Book", price: 28.00, image_url: "music.avif" },
    { name: "Travel Guide", price: 12.00, image_url: "travel.avif" },
    { name: "Biography", price: 18.00, image_url: "biography.avif" }
  ]
};

// ✅ 3. Insert each product into the database
const insertQuery = "INSERT INTO products (name, category, price, image_url) VALUES (?, ?, ?, ?)";

Object.entries(productData).forEach(([category, products]) => {
  products.forEach(p => {
    connection.query(insertQuery, [p.name, category, p.price, p.image_url], (err, result) => {
      if (err) {
        console.error(`Error inserting ${p.name}:`, err.message);
      } else {
        console.log(`Inserted: ${p.name}`);
      }
    });
  });
});
