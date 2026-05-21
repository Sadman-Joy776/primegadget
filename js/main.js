const products = [
    { id: 1, name: "Wireless Noise-Cancelling Headphones", category: "Audio", price: 35000, oldPrice: 47000, img: "images/Headphone.webp", badge: "Sale" },
    { id: 2, name: "4K Ultra HD Smart TV 55\"", category: "TV & Video", price: 95000, oldPrice: 120000, img: "images/Smart tv.webp", badge: "Best Seller" },
    { id: 3, name: "Smartwatch Pro Series", category: "Wearables", price: 29000, oldPrice: 0, img: "images/Smartwatch.webp", badge: "" },
    { id: 4, name: "Bluetooth Portable Speaker", category: "Audio", price: 10500, oldPrice: 0, img: "images/speaker.svg", badge: "New" },
    { id: 5, name: "Laptop Stand Adjustable", category: "Accessories", price: 5800, oldPrice: 8200, img: "images/laptop-stand.svg", badge: "" },
    { id: 6, name: "Mechanical Gaming Keyboard", category: "Gaming", price: 15000, oldPrice: 0, img: "images/keyboard.svg", badge: "Popular" },
    { id: 7, name: "Wireless Ergonomic Mouse", category: "Accessories", price: 7000, oldPrice: 9500, img: "images/mouse.svg", badge: "" },
    { id: 8, name: "USB-C Hub 7-in-1", category: "Accessories", price: 4600, oldPrice: 0, img: "images/usb-hub.svg", badge: "Sale" },
    { id: 9, name: "Noise-Cancelling Earbuds Pro", category: "Audio", price: 21000, oldPrice: 27000, img: "images/earbuds.svg", badge: "New" },
    { id: 10, name: "Portable Power Bank 20000mAh", category: "Accessories", price: 7000, oldPrice: 0, img: "images/powerbank.svg", badge: "" },
    { id: 11, name: "Fitness Tracker Band", category: "Wearables", price: 11800, oldPrice: 16500, img: "images/fitness-tracker.svg", badge: "Sale" },
    { id: 12, name: "Wireless Charging Pad", category: "Accessories", price: 3500, oldPrice: 0, img: "images/charger.svg", badge: "Best Seller" },
    { id: 13, name: "Webcam 4K Ultra HD", category: "Accessories", price: 14000, oldPrice: 0, img: "images/webcam.svg", badge: "New" },
    { id: 14, name: "Gaming Mouse Pad RGB", category: "Gaming", price: 4600, oldPrice: 0, img: "images/mousepad.svg", badge: "" },
    { id: 15, name: "Tablet Stand Foldable", category: "Accessories", price: 4000, oldPrice: 5800, img: "images/tablet-stand.svg", badge: "Sale" },
    { id: 16, name: "Bluetooth Over-Ear Headphones", category: "Audio", price: 23500, oldPrice: 33000, img: "images/over-ear.svg", badge: "Popular" },
];

let cart = JSON.parse(localStorage.getItem("primeCart")) || [];

function saveCart() {
    localStorage.setItem("primeCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.querySelectorAll(".cart-count").forEach(el => {
        el.textContent = cart.reduce((s, i) => s + i.qty, 0);
    });
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id, qty: 1, name: p.name, price: p.price, img: p.img });
    }
    saveCart();
    alert(`${p.name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart();
    renderCart();
}

function updateQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart();
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items-container");
    const summary = document.getElementById("cart-summary");
    const empty = document.getElementById("cart-empty");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "";
        if (empty) empty.style.display = "block";
        if (summary) summary.style.display = "none";
        return;
    }

    if (empty) empty.style.display = "none";
    if (summary) summary.style.display = "block";

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="price">৳${item.price.toLocaleString()}</div>
                <div class="qty-controls">
                    <button onclick="updateQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join("");

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("cart-subtotal").textContent = `৳${subtotal.toLocaleString()}`;
    document.getElementById("cart-total").textContent = `৳${subtotal.toLocaleString()}`;
}

function renderProducts(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = list.map(p => {
        const savings = p.oldPrice ? p.oldPrice - p.price : 0;
        return `
        <div class="product-card">
            <a href="product-detail.html?id=${p.id}" class="img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy">
                ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
            </a>
            <div class="info">
                <h3><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
                <div class="price-row">
                    <span class="price">৳${p.price.toLocaleString()}</span>
                    ${p.oldPrice ? `<span class="old-price">৳${p.oldPrice.toLocaleString()}</span>` : ""}
                    ${savings > 0 ? `<span class="savings">৳${savings.toLocaleString()} OFF</span>` : ""}
                </div>
                <button class="btn btn-primary" onclick="addToCart(${p.id})" style="margin-top:.5rem;padding:.5rem;font-size:.8rem;">Add to Cart</button>
            </div>
        </div>
    `}).join("");
}

function renderHero() {
    const container = document.getElementById("hero-slider");
    if (!container) return;
    const slides = [
        { img: "https://placehold.co/1280x720/F17E23/ffffff?text=Summer+Sale+Up+to+40%25+OFF", link: "shop.html" },
        { img: "https://placehold.co/1280x720/111827/ffffff?text=New+Gadgets+Arrived", link: "shop.html" },
        { img: "https://placehold.co/1280x720/2563eb/ffffff?text=Premium+Electronics", link: "shop.html" },
    ];
    container.innerHTML = slides.map((s, i) =>
        `<a href="${s.link}"><img src="${s.img}" alt="Slide" class="${i === 0 ? 'active' : ''}"></a>`
    ).join("") + `<div class="hero-dots">${slides.map((_, i) =>
        `<button class="${i === 0 ? 'active' : ''}" data-index="${i}"></button>`
    ).join("")}</div>`;

    let current = 0;
    const imgs = container.querySelectorAll("img");
    const dots = container.querySelectorAll(".hero-dots button");

    function goTo(idx) {
        imgs.forEach(img => img.classList.remove("active"));
        dots.forEach(d => d.classList.remove("active"));
        imgs[idx].classList.add("active");
        dots[idx].classList.add("active");
        current = idx;
    }

    dots.forEach(d => {
        d.addEventListener("click", () => goTo(parseInt(d.dataset.index)));
    });

    setInterval(() => goTo((current + 1) % slides.length), 4000);
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderProducts("product-grid", products);
    renderHero();

    const detailContainer = document.getElementById("product-detail");
    if (detailContainer) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get("id"));
        const p = products.find(x => x.id === id);
        if (p) {
            const savings = p.oldPrice ? p.oldPrice - p.price : 0;
            detailContainer.innerHTML = `
                <div class="img-wrap">
                    <img src="${p.img}" alt="${p.name}">
                </div>
                <div class="detail-info">
                    <h1>${p.name}</h1>
                    <div class="rating">★★★★★ (128 reviews)</div>
                    <div class="price">৳${p.price.toLocaleString()}${p.oldPrice ? ` <del>৳${p.oldPrice.toLocaleString()}</del>` : ""}</div>
                    ${savings > 0 ? `<div class="savings">Save ৳${savings.toLocaleString()}</div>` : ""}
                    <p class="desc">Experience premium quality with the ${p.name}. Designed for those who demand the best, this ${p.category.toLowerCase()} gadget combines cutting-edge technology with sleek design. Perfect for everyday use.</p>
                    <select>
                        <option>Standard Delivery (Free)</option>
                        <option>Express Delivery (৳1,200)</option>
                    </select>
                    <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
                    <button class="btn btn-outline" style="margin-top:.5rem;">Add to Wishlist</button>
                </div>
            `;
        } else {
            detailContainer.innerHTML = "<p>Product not found.</p>";
        }
    }

    renderCart();

    const hamburger = document.getElementById("hamburger");
    const mobileNav = document.getElementById("mobile-nav");
    const overlay = document.getElementById("overlay");
    const closeNav = document.getElementById("close-nav");

    if (hamburger && mobileNav && overlay) {
        const open = () => { mobileNav.classList.add("open"); overlay.classList.add("show"); };
        const close = () => { mobileNav.classList.remove("open"); overlay.classList.remove("show"); };
        hamburger.addEventListener("click", open);
        if (closeNav) closeNav.addEventListener("click", close);
        overlay.addEventListener("click", close);
    }
});
