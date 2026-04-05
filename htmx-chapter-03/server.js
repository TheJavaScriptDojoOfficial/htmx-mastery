const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

const products = [
  "Apple iPhone 15",
  "Apple MacBook Air",
  "Samsung Galaxy S24",
  "Samsung Smart TV",
  "Sony Headphones",
  "Sony PlayStation 5",
  "Dell XPS Laptop",
  "HP Pavilion Laptop",
  "Logitech Wireless Mouse",
  "Logitech Mechanical Keyboard",
  "Boat Bluetooth Speaker",
  "JBL Flip Speaker",
  "Nike Running Shoes",
  "Adidas Sports Shoes",
  "Puma Training Shoes",
  "Canon DSLR Camera",
  "Nikon Mirrorless Camera",
  "OnePlus Nord Phone",
  "Realme Buds Air",
  "Asus Gaming Laptop",
];

app.use(express.static(path.join(__dirname, "public")));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

app.get("/search", (req, res) => {
  const q = (req.query.q || "").trim().toLowerCase();

  if (!q) {
    return res.send(`
      <div class="empty-state">
        Start typing to search products...
      </div>
    `);
  }

  const filtered = products.filter((item) => item.toLowerCase().includes(q));

  if (filtered.length === 0) {
    return res.send(`
      <div class="empty-state">
        No results found for "<strong>${escapeHtml(req.query.q || "")}</strong>"
      </div>
    `);
  }

  const items = filtered
    .map(
      (item) => `
        <li class="result-item">
          ${escapeHtml(item)}
        </li>
      `,
    )
    .join("");

  res.send(`
    <div class="results-wrapper">
      <div class="results-title">
        Results for "<strong>${escapeHtml(req.query.q || "")}</strong>"
      </div>
      <ul class="results-list">
        ${items}
      </ul>
    </div>
  `);
});

app.get("/load-tip", (req, res) => {
  res.send(`
    <div class="tip-box">
      ✅ Loaded once successfully. This request will not trigger again because of <code>once</code>.
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
