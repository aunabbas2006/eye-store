// ---- Config ----
const WHATSAPP_NUMBER = "923108512990";

// ---- Data ----
const PRODUCTS = [
  { id: "clark-round", name: "Clark Round", cat: "men", price: 3200, img: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?q=80&w=800&auto=format&fit=crop" },
  { id: "meridian-square", name: "Meridian Square", cat: "men", price: 3800, img: "https://images.unsplash.com/photo-1556306510-31ca015374b0?q=80&w=800&auto=format&fit=crop" },
  { id: "halo-cateye", name: "Halo Cat-Eye", cat: "women", price: 3500, img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=800&auto=format&fit=crop" },
  { id: "noor-oval", name: "Noor Oval", cat: "women", price: 3900, img: "https://images.unsplash.com/photo-1589176449149-71f7ea77ec25?q=80&w=800&auto=format&fit=crop" },
  { id: "junior-flex", name: "Junior Flex", cat: "kids", price: 2200, img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=800&auto=format&fit=crop" },
  { id: "bug-kids", name: "Bug Kids", cat: "kids", price: 2400, img: "https://images.unsplash.com/photo-1483412468200-72182dbbc544?q=80&w=800&auto=format&fit=crop" },
  { id: "aviator-classic", name: "Aviator Classic", cat: "sunglasses", price: 4200, img: "https://images.unsplash.com/photo-1603578119639-798b8413d8d7?q=80&w=800&auto=format&fit=crop" },
  { id: "wayfarer-matte", name: "Wayfarer Matte", cat: "sunglasses", price: 3600, img: "https://images.unsplash.com/photo-1646084081219-1090f72a531c?q=80&w=800&auto=format&fit=crop" },
  { id: "rose-tint", name: "Rose Tint", cat: "women", price: 4600, img: "https://images.unsplash.com/photo-1617791932882-a70117e3564d?q=80&w=800&auto=format&fit=crop" },
  { id: "storm-grey", name: "Storm Grey", cat: "men", price: 3400, img: "https://images.unsplash.com/photo-1582142407894-ec85a1260a46?q=80&w=800&auto=format&fit=crop" },
  { id: "pearl-cat", name: "Pearl Cat", cat: "women", price: 3750, img: "https://images.unsplash.com/photo-1608906709312-fe17f7c1a5a6?q=80&w=800&auto=format&fit=crop" },
];

const LENSES = [
  { name: "Single Vision", desc: "Standard prescription lens, included with every frame.", price: "Included" },
  { name: "Anti-Glare Coating", desc: "Cuts screen and headlight glare for night driving and desk work.", price: "+ Rs. 800" },
  { name: "Blue Light Blocker", desc: "Filters blue light from screens, reduces eye strain.", price: "+ Rs. 1,200" },
  { name: "High-Index Thin Lens", desc: "Thinner, lighter lens for stronger prescriptions.", price: "+ Rs. 2,500" },
  { name: "Photochromic", desc: "Darkens automatically in sunlight, clear indoors.", price: "+ Rs. 3,500" },
  { name: "Progressive (No-Line)", desc: "Bifocal correction without a visible line.", price: "+ Rs. 6,000" },
];

// ---- Cart (localStorage) ----
const CART_KEY = "awais-optics-cart";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = (cart) => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); };

function addToCart(id) {
  const cart = getCart();
  const line = cart.find((l) => l.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  openCart();
}

function setQty(id, qty) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter((l) => l.id !== id);
  else cart.find((l) => l.id === id).qty = qty;
  saveCart(cart);
}

function formatPKR(n) {
  return "Rs. " + n.toLocaleString("en-PK");
}

function renderCart() {
  const cart = getCart();
  const itemsEl = document.getElementById("cartItems");
  const count = cart.reduce((s, l) => s + l.qty, 0);
  document.getElementById("cartCount").textContent = count;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
  } else {
    itemsEl.innerHTML = cart
      .map((line) => {
        const p = PRODUCTS.find((x) => x.id === line.id);
        return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">${formatPKR(p.price)}</div>
            <div class="qty-row">
              <button data-qty="${line.id}:${line.qty - 1}">−</button>
              <span>${line.qty}</span>
              <button data-qty="${line.id}:${line.qty + 1}">+</button>
            </div>
            <button class="qty-remove" data-remove="${line.id}">Remove</button>
          </div>
        </div>`;
      })
      .join("");
  }

  const subtotal = cart.reduce((s, l) => s + PRODUCTS.find((x) => x.id === l.id).price * l.qty, 0);
  document.getElementById("cartSubtotal").textContent = formatPKR(subtotal);

  const message = cart.length
    ? "Hi Awais Optics, I'd like to order:\n" +
      cart.map((l) => `- ${PRODUCTS.find((x) => x.id === l.id).name} x${l.qty}`).join("\n") +
      `\nSubtotal: ${formatPKR(subtotal)}`
    : "Hi Awais Optics, I have a question about your frames.";
  document.getElementById("checkoutBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

// ---- Render products ----
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
  grid.innerHTML = list
    .map(
      (p, i) => `
    <div class="card" style="--d:${i % 4}">
      <div class="card-img">
        <span class="card-index">${String(i + 1).padStart(2, "0")}</span>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-cat"><span class="dot dot-${p.cat}"></span>${p.cat}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-price">${formatPKR(p.price)}</div>
        <button class="card-add" data-add="${p.id}" data-cursor>Add to Cart</button>
      </div>
    </div>`
    )
    .join("");
  observeReveal(grid.querySelectorAll(".card"));
}

function renderLenses() {
  document.getElementById("lensGrid").innerHTML = LENSES.map(
    (l, i) => `
    <div class="lens-card" style="--d:${i % 3}">
      <h3>${l.name}</h3>
      <p>${l.desc}</p>
      <div class="lens-price">${l.price}</div>
    </div>`
  ).join("");
  observeReveal(document.querySelectorAll("#lensGrid .lens-card"));
}

// ---- Scroll reveal ----
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    )
  : null;

function observeReveal(els) {
  if (!revealObserver) { els.forEach((el) => el.classList.add("in")); return; }
  els.forEach((el) => revealObserver.observe(el));
}

// ---- Events ----
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) addToCart(add.dataset.add);

  const qty = e.target.closest("[data-qty]");
  if (qty) {
    const [id, val] = qty.dataset.qty.split(":");
    setQty(id, parseInt(val, 10));
  }

  const remove = e.target.closest("[data-remove]");
  if (remove) setQty(remove.dataset.remove, 0);

  const filterBtn = e.target.closest(".filter-btn");
  if (filterBtn) {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    filterBtn.classList.add("active");
    renderProducts(filterBtn.dataset.filter);
  }
});

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);
document.getElementById("burger").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("open");
});
document.querySelectorAll(".mobile-menu a").forEach((a) =>
  a.addEventListener("click", () => document.getElementById("mobileMenu").classList.remove("open"))
);

const waLink = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("whatsappFab").href = waLink;
document.getElementById("footerWhatsapp").href = waLink;
document.getElementById("ctaWhatsapp").href = `${waLink}?text=${encodeURIComponent("Hi Awais Optics, I need help picking a frame.")}`;

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
renderLenses();
renderCart();
observeReveal(document.querySelectorAll(".reveal"));

// ---- Preloader + entrance choreography ----
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const counter = document.getElementById("preloaderCount");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    preloader.classList.add("loaded");
    document.getElementById("nav").classList.add("in");
    document.querySelectorAll(".cross").forEach((c) => c.classList.add("in"));
    document.querySelector(".hero").classList.add("ready");
    setTimeout(() => preloader.classList.add("hidden"), 700);
  };

  if (reduceMotion || !counter) { finish(); return; }

  // Safety net: rAF is throttled in backgrounded/unfocused tabs, so don't rely on it alone.
  setTimeout(finish, 2500);

  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    counter.textContent = Math.round(progress * 100);
    if (progress < 1) requestAnimationFrame(tick);
    else setTimeout(finish, 150);
  }
  requestAnimationFrame(tick);
});

// ---- Custom cursor ----
if (window.matchMedia("(pointer: fine)").matches) {
  const cursor = document.getElementById("cursor");
  let x = 0, y = 0;
  window.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  });
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, [data-cursor]")) cursor.classList.add("hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, [data-cursor]")) cursor.classList.remove("hover");
  });
}

// ---- Hero visual parallax ----
const heroVisual = document.getElementById("heroVisual");
const heroVisualInner = document.getElementById("heroVisualInner");
if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("mousemove", (e) => {
    const r = heroVisual.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    heroVisualInner.style.transform = `rotateY(${px * 10}deg) rotateX(${py * -10}deg)`;
  });
  heroVisual.addEventListener("mouseleave", () => {
    heroVisualInner.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// ---- Scroll progress + active nav link ----
const scrollBar = document.getElementById("scrollBar");
const navLinks = document.querySelectorAll("[data-nav]");
const sections = [...navLinks].map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar) scrollBar.style.width = `${(scrollTop / docHeight) * 100}%`;

  let current = null;
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - window.innerHeight * 0.4) current = sec.id;
  });
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();
