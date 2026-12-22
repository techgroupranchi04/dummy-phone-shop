const products = [
  {
    id: "iphone-15",
    brand: "Apple",
    model: "iPhone 15",
    detail: "128GB · Black",
    price: 699,
    compareAt: 799,
    badge: "A GOOD DEAL",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "pixel-8",
    brand: "Google",
    model: "Pixel 8",
    detail: "128GB · Hazel",
    price: 549,
    compareAt: 699,
    badge: "BESTSELLER",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "galaxy-s24",
    brand: "Samsung",
    model: "Galaxy S24",
    detail: "256GB · Onyx Black",
    price: 749,
    compareAt: 859,
    badge: "JUST RIGHT",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "iphone-14",
    brand: "Apple",
    model: "iPhone 14",
    detail: "128GB · Midnight",
    price: 579,
    compareAt: 699,
    badge: "NICE & EASY",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "pixel-8a",
    brand: "Google",
    model: "Pixel 8a",
    detail: "128GB · Aloe",
    price: 449,
    compareAt: 499,
    badge: "POCKET FRIENDLY",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "galaxy-a55",
    brand: "Samsung",
    model: "Galaxy A55",
    detail: "128GB · Awesome Navy",
    price: 399,
    compareAt: 449,
    badge: "SLEEPER HIT",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "iphone-se",
    brand: "Apple",
    model: "iPhone SE",
    detail: "128GB · Starlight",
    price: 429,
    compareAt: 479,
    badge: "SMALL BUT MIGHTY",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=82"
  },
  {
    id: "galaxy-s23",
    brand: "Samsung",
    model: "Galaxy S23",
    detail: "128GB · Cream",
    price: 599,
    compareAt: 799,
    badge: "LAST CALL",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=82"
  }
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const emptyState = document.querySelector("#empty-state");
const resultsMessage = document.querySelector("#results-message");
const cartDrawer = document.querySelector("#cart-drawer");
const cartOverlay = document.querySelector("#cart-overlay");
const toast = document.querySelector("#toast");
let activeFilter = "all";
let cart = loadCart();
let toastTimeout;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("dummy-phone-shop-cart") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      item &&
      products.some((product) => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch (error) {
    console.error("Could not read the saved shopping bag.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("dummy-phone-shop-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag.", error);
    showToast("Your bag could not be saved on this device.");
  }
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleProducts = products
    .filter((product) => activeFilter === "all" || product.brand.toLowerCase() === activeFilter)
    .filter((product) => `${product.brand} ${product.model} ${product.detail}`.toLowerCase().includes(query));

  if (sortSelect.value === "price-asc") visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-desc") visibleProducts.sort((a, b) => b.price - a.price);

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.brand} ${product.model}" loading="lazy">
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.brand} ${product.model} to bag">+</button>
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <div class="product-name-line"><h3 class="product-name">${product.model}</h3><span class="product-price">${currency.format(product.price)}</span></div>
        <p class="product-detail">${product.detail}</p>
        <div class="product-rating"><span aria-label="5 stars">★★★★★</span> ${product.rating} · A very good phone</div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visibleProducts.length > 0;
  grid.hidden = visibleProducts.length === 0;
  resultsMessage.textContent = `${visibleProducts.length} nice ${visibleProducts.length === 1 ? "phone" : "phones"}${query ? ` for “${searchInput.value.trim()}”` : ""}`;
}

function renderCart() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  document.querySelector("#cart-count").textContent = totalItems;
  document.querySelector("#drawer-count").textContent = `(${totalItems})`;
  document.querySelector("#cart-subtotal").textContent = currency.format(subtotal);
  document.querySelector("#cart-items").innerHTML = cart.map((item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return "";
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="" loading="lazy">
        <div>
          <span class="cart-item-brand">${product.brand}</span>
          <h3 class="cart-item-name">${product.model}</h3>
          <div class="quantity-controls" aria-label="Quantity for ${product.model}">
            <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.model}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.model}">+</button>
          </div>
        </div>
        <div class="cart-item-end">
          <span class="cart-item-price">${currency.format(product.price * item.quantity)}</span>
          <button class="remove-item" type="button" data-remove="${product.id}">Remove</button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelector("#cart-empty").hidden = cart.length > 0;
  document.querySelector("#cart-footer").hidden = cart.length === 0;
}

function addToCart(id) {
  const item = cart.find((entry) => entry.id === id);
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  renderCart();
  const product = products.find((entry) => entry.id === id);
  if (product) showToast(`${product.model} added to your bag.`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setCartOpen(isOpen) {
  cartDrawer.classList.toggle("is-open", isOpen);
  cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  cartDrawer.inert = !isOpen;
  cartOverlay.hidden = !isOpen;
  document.body.classList.toggle("no-scroll", isOpen);
  if (isOpen) {
    window.requestAnimationFrame(() => cartOverlay.classList.add("is-visible"));
    document.querySelector("#close-cart").focus();
  } else {
    cartOverlay.classList.remove("is-visible");
    document.querySelector("#open-cart").focus();
  }
}

document.querySelector("#shop").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});

document.querySelector("#cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    const item = cart.find((entry) => entry.id === quantityButton.dataset.quantity);
    if (item) {
      item.quantity += Number(quantityButton.dataset.change);
      if (item.quantity <= 0) cart = cart.filter((entry) => entry !== item);
    }
  } else if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
  } else {
    return;
  }

  saveCart();
  renderCart();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector("#clear-search").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "all";
  document.querySelectorAll(".filter-button").forEach((button) => {
    const isActive = button.dataset.filter === "all";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
});

document.querySelector("#open-cart").addEventListener("click", () => setCartOpen(true));
document.querySelector("#close-cart").addEventListener("click", () => setCartOpen(false));
cartOverlay.addEventListener("click", () => setCartOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => setCartOpen(false));
document.querySelector("#checkout-button").addEventListener("click", () => showToast("Checkout is coming soon. Your bag is saved!"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) setCartOpen(false);
});

renderProducts();
renderCart();
