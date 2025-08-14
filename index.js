const express = require("express");
const app = express();
const path = require("path");
const mysql = require("mysql2");
const session = require("express-session");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, 'views'));
const ejsMate = require("ejs-mate");
app.engine("ejs",ejsMate);
require("dotenv").config();

// MySQL connection setup
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD
});

// Test DB connection
try {
  connection.query("SHOW TABLES", (err, result) => {
    if (err) throw err;
    console.log(result);
  });
} catch (err) {
  console.log(err);
}

// ✅ Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

// ✅ Make user available in all templates
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ================= ROUTES =================

// ✅ SignUp Page
app.get("/signUp", (req, res) => {
  res.render("signup.ejs");
});

// ✅ Handle SignUp Form
app.post("/signUp", (req, res) => {
  const { username, email, password } = req.body;

  const q = "INSERT INTO user (username, email, password) VALUES (?, ?, ?)";
  connection.query(q, [username, email, password], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.send("Something went wrong.");
    }
    console.log("User registered:", result);
    res.redirect("/login");
  });
});

// ✅ Login Page
app.get("/login", (req, res) => {
  res.render("login.ejs");
});

// ✅ Handle Login Form
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const q = "SELECT * FROM user WHERE email = ? AND password = ?";
  connection.query(q, [email, password], (err, results) => {
    if (err) {
      console.error("Login error:", err);
      return res.send("Something went wrong.");
    }

    if (results.length > 0) {
      req.session.user = results[0]; // 🔒 Save user to session
      const userId = req.session.user.id;
      console.log("Login successful:", results[0]);
     res.redirect('/');

    } else {
      res.send("Invalid email or password");
    }
  });
});

// ✅ Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// ✅ Home Route
app.get("/", (req, res) => {
  res.render("index.ejs");
});

// ✅ Feedback Page
app.get("/feedback", (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  res.render("feedback.ejs");
});

// ✅ Handle Feedback Form
app.post("/feedback", (req, res) => {
  if (!req.session.user) return res.redirect("/login");

  const feedback = req.body.feedback;
  const email = req.session.user.email;

  const q = "INSERT INTO feedback (Email, feedback) VALUES (?, ?)";
  connection.query(q, [email, feedback], (err, result) => {
    if (err) {
      console.error("Error inserting feedback:", err);
      return res.send("Something went wrong.");
    }
    console.log("Feedback received:", result);
    res.redirect("/");
  });
});

//Create a /search Route in Express
app.get("/search", (req, res) => {
  const query = req.query.query;
  if (!query) return res.redirect("/");

  const sql = `
    SELECT * FROM products
    WHERE name LIKE ? OR category LIKE ?
  `;
  const like = `%${query}%`;

  connection.query(sql, [like, like], (err, results) => {
    if (err) {
      console.error("Search error:", err);
      return res.send("Error occurred during search.");
    }
    res.render("searchResults.ejs", { query, products: results });
  });
});

//for individual product page

app.get("/product/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM products WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) return res.send("Error loading product.");
    if (results.length === 0) return res.send("Product not found.");

    const product = results[0];
    res.render("productDetail.ejs", { product });
  });
});

// Contact Page
app.get("/contact", (req, res) => {
  res.render("contact");
});





// ✅ Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

// CREATE TABLE products (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(255),
//     category VARCHAR(100),
//     price DECIMAL(10,2),
//     image_url VARCHAR(255),
//     description TEXT
// );

// CREATE TABLE cart (
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   user_id INT,
//   product_id INT,
//   quantity INT DEFAULT 1,
//   FOREIGN KEY (user_id) REFERENCES user(id),
//   FOREIGN KEY (product_id) REFERENCES products(id)
// );

