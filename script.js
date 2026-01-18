/* ===============================
   SMOOTH SCROLL + NAV ACTIVE
================================ */
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    // KHUSUS KONTAK KAMI → TOGGLE MODAL
    if (this.id === "menu-kontak") {
      e.preventDefault();
      toggleKontak();
      closeMobileMenu();
      return;
    }

    // SCROLL NORMAL
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    // ACTIVE STATE
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");

    closeMobileMenu();
  });
});

/* ===============================
   AUTO ACTIVE SAAT SCROLL
   (HANYA PRODUK, BUKAN KONTAK)
================================ */
window.addEventListener("scroll", () => {
  const produk = document.getElementById("produk");
  const menuProduk = document.getElementById("menu-produk");
  const menuKontak = document.getElementById("menu-kontak");

  const pos = window.scrollY + 120;

  if (produk && pos >= produk.offsetTop) {
    menuProduk.classList.add("active");
    menuKontak.classList.remove("active");
  }
});

/* ===============================
   FILTER PRODUK + ANIMASI
================================ */
function filterProduk(kategori, btn) {
  const cards = document.querySelectorAll(".card");
  const buttons = document.querySelectorAll(".sidebar button");

  buttons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  cards.forEach(card => {
    card.style.display =
      kategori === "all" || card.dataset.kategori === kategori
        ? "block"
        : "none";
  });

  animateCards();
}

function animateCards() {
  document.querySelectorAll(".card").forEach(card => {
    card.style.animation = "none";
    card.offsetHeight;
    card.style.animation = "fadeUp 0.4s ease";
  });
}

/* ===============================
   CART
================================ */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  const item = cart.find(p => p.name === name);
  item ? item.qty++ : cart.push({ name, price, qty: 1 });
  saveCart();
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    count += item.qty;
    cartItems.innerHTML += `
      <li>
        ${item.name} x${item.qty}
        <button onclick="removeItem(${i})">❌</button>
      </li>`;
  });

  if (cartTotal) cartTotal.textContent = "Rp " + total.toLocaleString("id-ID");
  if (cartCount) cartCount.textContent = count;
}

function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

renderCart();

/* ===============================
   NAV & SIDEBAR MOBILE
================================ */
function toggleMenu() {
  document.querySelector(".nav-menu").classList.toggle("active");
}

function closeMobileMenu() {
  document.querySelector(".nav-menu").classList.remove("active");
}

function toggleKategori() {
  document.querySelector(".sidebar").classList.toggle("active");
}

/* ===============================
   KONTAK KAMI MODAL (FINAL)
================================ */
const kontakOverlay = document.getElementById("kontakOverlay");
const kontakSheet = document.getElementById("kontakSheet");

function toggleKontak() {
  kontakOverlay.classList.toggle("active");
  kontakSheet.classList.toggle("active");
}

function closeKontak() {
  kontakOverlay.classList.remove("active");
  kontakSheet.classList.remove("active");
}

// klik overlay → tutup
kontakOverlay.addEventListener("click", closeKontak);
