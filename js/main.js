// ---------- shared helpers ----------

// set footer year on all pages
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- product data ----------

const products = [
  { name: "Local Coffee Beans", category: "food", price: 8.5, image: "images/coffee.jpg" },
  { name: "Rice Crackers",     category: "food", price: 2.0, image: "images/crackers.jpg" },
  { name: "Handmade Basket",   category: "craft", price: 12.0, image: "images/basket.jpg" }
];

// ---------- product rendering + search + sort (products page) ----------

const productList = document.getElementById("product-list");
const searchBox   = document.getElementById("search-box");
const sortMenu    = document.getElementById("sort");

// working state for Week 5 lessons
let currentProducts = [...products];

function renderProducts(list) {
  if (!productList) return;

  productList.innerHTML = "";

  list.forEach(function (item) {
    const card = document.createElement("article");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Category: ${item.category}</p>
      <p><strong>$${item.price.toFixed(2)} USD</strong></p>
      <button type="button" class="btn-add">Add to Cart</button>
    `;

    productList.appendChild(card);
  });
}

// initial render on products page
if (productList) {
  renderProducts(currentProducts);
}

// live search
if (searchBox && productList) {
  searchBox.addEventListener("input", function () {
    const keyword = searchBox.value.toLowerCase();

    const filtered = currentProducts.filter(function (item) {
      return item.name.toLowerCase().includes(keyword);
    });

    renderProducts(filtered);
  });
}

// sorting
if (sortMenu && productList) {
  sortMenu.addEventListener("change", function () {
    if (sortMenu.value === "price") {
      currentProducts.sort((a, b) => a.price - b.price);
    } else {
      currentProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    renderProducts(currentProducts);
  });
}

// ---------- contact form validation (contact page) ----------

const contactForm   = document.getElementById("contact-form");
const statusElement = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      if (statusElement) statusElement.textContent = "All fields are required.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      if (statusElement) statusElement.textContent = "Please enter a valid email address.";
      return;
    }

    if (statusElement) statusElement.textContent = "Message sent successfully (demo only).";
    contactForm.reset();
  });
}
