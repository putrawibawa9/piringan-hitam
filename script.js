const products = [
  {
    title: "Miles Davis - Kind of Blue",
    genre: "Jazz",
    condition: "NM / VG+",
    price: 620000,
    cover: "#34494f",
    label: "#d7b36a",
  },
  {
    title: "The Beatles - Abbey Road",
    genre: "Rock",
    condition: "VG+ / VG+",
    price: 780000,
    cover: "#6f7f8a",
    label: "#d8e0d7",
  },
  {
    title: "Erykah Badu - Mama's Gun",
    genre: "Soul",
    condition: "M / M",
    price: 540000,
    cover: "#8b4b3c",
    label: "#e3c98f",
  },
  {
    title: "Koes Plus - Volume 2",
    genre: "Indo",
    condition: "VG / VG+",
    price: 450000,
    cover: "#c69142",
    label: "#44352c",
  },
  {
    title: "John Coltrane - Blue Train",
    genre: "Jazz",
    condition: "NM / NM",
    price: 690000,
    cover: "#285f89",
    label: "#f3f0df",
  },
  {
    title: "Fleetwood Mac - Rumours",
    genre: "Rock",
    condition: "VG+ / EX",
    price: 510000,
    cover: "#d7d2c7",
    label: "#6e8f70",
  },
  {
    title: "Marvin Gaye - What's Going On",
    genre: "Soul",
    condition: "EX / EX",
    price: 580000,
    cover: "#52624a",
    label: "#d6d1c1",
  },
  {
    title: "Guruh Gipsy - Guruh Gipsy",
    genre: "Indo",
    condition: "VG+ / VG",
    price: 880000,
    cover: "#9c3e31",
    label: "#f1d488",
  },
];

const formatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const productGrid = document.querySelector("#productGrid");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const cartItems = document.querySelector("#cartItems");
const cartPanel = document.querySelector(".cart-panel");
const filterButtons = document.querySelectorAll(".filter-button");
const cart = [];

function renderProducts(filter = "all") {
  const visibleProducts = filter === "all" ? products : products.filter((product) => product.genre === filter);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="cover" style="--cover: ${product.cover}; --label: ${product.label}" aria-hidden="true"></div>
          <div class="product-info">
            <div class="product-meta">
              <span>${product.genre}</span>
              <span>${product.condition}</span>
            </div>
            <h3>${product.title}</h3>
            <div class="buy-row">
              <span class="price">${formatter.format(product.price)}</span>
              <button class="add-button" type="button" data-title="${product.title}" aria-label="Tambah ${product.title} ke keranjang">+</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function updateCart() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatter.format(total);
  cartPanel.classList.toggle("has-items", cart.length > 0);
  cartItems.innerHTML = cart.map((item) => `<li><span>${item.title}</span><strong>${formatter.format(item.price)}</strong></li>`).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProducts(button.dataset.filter);
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  const product = products.find((item) => item.title === button.dataset.title);
  if (!product) return;

  cart.push(product);
  updateCart();
});

document.querySelector(".subscribe-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
});

renderProducts();
