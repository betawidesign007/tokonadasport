// =========================================
// 1. DATA KATALOG SEPATU (sepatu-1.jpg s.d. sepatu-6.jpg)
// =========================================
const products = [
  {
    id: 1,
    name: "Cortina Calfskin Sneaker",
    brand: "ATELIER MILANO",
    gender: "Men",
    style: "Sneakers",
    price: 2450000,
    badge: "Best Seller",
    colorway: "Triple White / Ice Blue Accent",
    image: "assets/images/sepatu-1.jpg",
    upper: "Italian Full-Grain Nappa Calfskin",
    insole: "Ortholite Memory Foam Cushion",
    outsole: "Hand-Stitched Margom Rubber",
    sizes: [39, 40, 41, 42, 43, 44],
    desc: "Sneakers kulit minimalis handcrafted dengan siluet bersih dan bantalan empuk untuk tampilan smart-casual sepanjang hari.",
  },
  {
    id: 2,
    name: "Aurelia Block Heel Loafer",
    brand: "MAISON CUIR",
    gender: "Women",
    style: "Heels & Loafers",
    price: 1890000,
    badge: "New Arrival",
    colorway: "Crimson Terracotta / Gold Buckle",
    image: "assets/images/sepatu-2.jpg",
    upper: "Supple Box Calf Leather",
    insole: "Padded Goat Leather Lining",
    outsole: "Anti-Slip Italian Leather Sole",
    sizes: [36, 37, 38, 39, 40],
    desc: "Loafers wanita berhak rendah 4 cm dengan aksen logam elegan, dirancang nyaman untuk aktivitas kantor maupun acara semi-formal.",
  },
  {
    id: 3,
    name: "AeroPulse Nitro Runner",
    brand: "VELOCE RUN",
    gender: "Unisex & Sport",
    style: "Running",
    price: 1650000,
    badge: "Top Rated",
    colorway: "Sky Blue / Flame Orange / Red",
    image: "assets/images/sepatu-3.jpg",
    upper: "Engineered Breathable Jacquard Mesh",
    insole: "Nitrogen-Infused High Rebound EVA",
    outsole: "High-Abrasion Carbon Rubber",
    sizes: [38, 39, 40, 41, 42, 43, 44],
    desc: "Sepatu lari ultra-ringan dengan pengembalian energi maksimal dan sirkulasi udara optimal untuk lari harian hingga half-marathon.",
  },
  {
    id: 4,
    name: "Kensington Goodyear Chelsea",
    brand: "HERITAGE BOOT CO.",
    gender: "Men",
    style: "Boots",
    price: 2850000,
    badge: "Limited",
    colorway: "Espresso Burnished / Amber",
    image: "assets/images/sepatu-4.jpg",
    upper: "French Waxed Suede & Calfskin",
    insole: "Cork-Filled Leather Footbed",
    outsole: "Goodyear Welted Studded Rubber",
    sizes: [40, 41, 42, 43, 44],
    desc: "Chelsea boots klasik dengan konstruksi Goodyear Welt tahan air dan karet elastis samping yang kokoh.",
  },
  {
    id: 5,
    name: "Savile Cap-Toe Oxford",
    brand: "ATELIER MILANO",
    gender: "Men",
    style: "Formal Leather",
    price: 2690000,
    badge: "Classic",
    colorway: "Midnight Obsidian / Oxblood",
    image: "assets/images/sepatu-5.jpg",
    upper: "Hand-Burnished Full-Grain Leather",
    insole: "Vegetable-Tanned Leather Insole",
    outsole: "Blake-Stitched Leather & Rubber Heel",
    sizes: [39, 40, 41, 42, 43],
    desc: "Sepatu formal Oxford dengan jahitan cap-toe presisi untuk acara bisnis, pernikahan, dan busana formal terbaik Anda.",
  },
  {
    id: 6,
    name: "Kinetic Street Retro Low",
    brand: "KINETIC LAB",
    gender: "Unisex & Sport",
    style: "Sneakers",
    price: 1490000,
    badge: "Hot Drop",
    colorway: "Cloud Blue / Sunset Orange / Crimson",
    image: "assets/images/sepatu-6.jpg",
    upper: "Premium Suede & Ripstop Nylon",
    insole: "Dual-Density Comfort Sockliner",
    outsole: "Gum Waffle Traction Outsole",
    sizes: [37, 38, 39, 40, 41, 42, 43],
    desc: "Sneakers bergaya retro-runner dengan kombinasi warna cerah biru muda, oranye, dan merah yang ikonik untuk gaya streetwear.",
  },
];

// =========================================
// 2. STATE APLIKASI
// =========================================
let selectedGender = "Semua";
let selectedStyle = "Semua";
let searchQuery = "";
let sortOrder = "featured";
let cart = JSON.parse(localStorage.getItem("solecraft_cart")) || [];
let currentModalProduct = null;
let selectedModalSize = null;

const WA_NUMBER = "6283897383272";

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// =========================================
// 3. RENDER KATALOG PRODUK
// =========================================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  let filtered = products.filter((item) => {
    const matchGender =
      selectedGender === "Semua" || item.gender === selectedGender;
    const matchStyle =
      selectedStyle === "Semua" || item.style === selectedStyle;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.style.toLowerCase().includes(q) ||
      item.upper.toLowerCase().includes(q);

    return matchGender && matchStyle && matchSearch;
  });

  if (sortOrder === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5 bg-white border rounded">
        <i class="bi bi-search fs-2 text-muted d-block mb-2"></i>
        <h6 class="fw-bold mb-1">Sepatu tidak ditemukan</h6>
        <p class="text-muted small mb-3">Coba ubah kata kunci pencarian atau reset filter kategori.</p>
        <button class="btn btn-gold btn-sm px-3 fw-bold" onclick="resetAllFilters()">Reset Filter</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="col-6 col-md-4">
        <div class="card product-card bg-white h-100">
          <div class="product-img-wrap" style="cursor: pointer" onclick="openProductModal(${item.id})">
            <span class="product-badge-tag">${item.badge}</span>
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="card-body p-3 d-flex flex-column">
            <div class="small fw-bold text-uppercase" style="color: #0284c7; font-size: 0.7rem;">
              ${item.brand}
            </div>
            <h6 class="font-serif fw-bold mb-1 mt-1" style="cursor: pointer" onclick="openProductModal(${item.id})">
              ${item.name}
            </h6>
            <div class="text-muted small mb-2" style="font-size: 0.75rem;">
              ${item.style} • EU ${item.sizes[0]}–${item.sizes[item.sizes.length - 1]}
            </div>
            <div class="mt-auto pt-2 border-top d-flex flex-column gap-2">
              <div class="fw-bold text-dark">${formatRupiah(item.price)}</div>
              <button
                class="btn btn-dark btn-sm w-100 text-uppercase fw-bold"
                style="font-size: 0.72rem;"
                onclick="openProductModal(${item.id})"
              >
                Pilih Ukuran
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    )
    .join("");
}

// =========================================
// 4. EVENT FILTER, SEARCH & SORT
// =========================================
function resetAllFilters() {
  selectedGender = "Semua";
  selectedStyle = "Semua";
  searchQuery = "";
  sortOrder = "featured";

  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "featured";

  document
    .querySelectorAll("#genderFilters .filter-sidebar-btn")
    .forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.gender === "Semua");
    });

  document.querySelectorAll("#styleFilters .style-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.style === "Semua");
  });

  renderProducts();
}

function filterByCategoryFromBanner(genderName) {
  selectedGender = genderName;
  document
    .querySelectorAll("#genderFilters .filter-sidebar-btn")
    .forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.gender === genderName);
    });
  renderProducts();

  const katalogSection = document.getElementById("katalog");
  if (katalogSection) {
    katalogSection.scrollIntoView({ behavior: "smooth" });
  }
}

// =========================================
// 5. MODAL DETAIL PRODUK & PILIH UKURAN
// =========================================
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  currentModalProduct = product;
  selectedModalSize = product.sizes[0];

  document.getElementById("modalBrand").textContent = product.brand;
  document.getElementById("modalImg").src = product.image;
  document.getElementById("modalImg").alt = product.name;
  document.getElementById("modalCategory").textContent =
    `${product.gender} • ${product.style}`;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalColorway").textContent = product.colorway;
  document.getElementById("modalPrice").textContent = formatRupiah(
    product.price,
  );
  document.getElementById("modalDesc").textContent = product.desc;
  document.getElementById("modalUpper").textContent = product.upper;
  document.getElementById("modalInsole").textContent = product.insole;
  document.getElementById("modalOutsole").textContent = product.outsole;

  renderModalSizes();
  updateModalWaLink();

  const modalEl = document.getElementById("productModal");
  const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
  modalInstance.show();
}

function renderModalSizes() {
  const container = document.getElementById("modalSizeSelector");
  if (!container || !currentModalProduct) return;

  container.innerHTML = currentModalProduct.sizes
    .map(
      (size) => `
      <button
        type="button"
        class="size-btn ${size === selectedModalSize ? "active" : ""}"
        onclick="selectModalSize(${size})"
      >
        ${size}
      </button>
    `,
    )
    .join("");
}

function selectModalSize(size) {
  selectedModalSize = size;
  renderModalSizes();
  updateModalWaLink();
}

function updateModalWaLink() {
  const waBtn = document.getElementById("modalWaBtn");
  if (!waBtn || !currentModalProduct) return;

  const message = `Halo Nada Sport, saya ingin menanyakan stok produk berikut:\n- Produk: ${currentModalProduct.name} (${currentModalProduct.brand})\n- Ukuran: ${selectedModalSize} EU\n- Harga: ${formatRupiah(currentModalProduct.price)}`;
  waBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// =========================================
// 6. SHOPPING BAG & FORM PESANAN WHATSAPP
// =========================================
function saveCart() {
  localStorage.setItem("solecraft_cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      size: size,
      qty: 1,
    });
  }

  saveCart();
}

function updateCartQty(key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  saveCart();
}

function removeCartItem(key) {
  cart = cart.filter((i) => i.key !== key);
  saveCart();
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const badge = document.getElementById("cartBadge");
  const subtotalEl = document.getElementById("cartSubtotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (badge) badge.textContent = totalQty;
  if (subtotalEl) subtotalEl.textContent = formatRupiah(totalPrice);
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="bi bi-bag fs-1 d-block mb-2" style="color: #38bdf8;"></i>
        <p class="small mb-0">Shopping bag Anda masih kosong.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="d-flex gap-3 py-3 border-bottom align-items-center">
        <img src="${item.image}" alt="${item.name}" style="width: 64px; height: 64px; object-fit: cover; border-radius: 4px;" />
        <div class="flex-grow-1">
          <div class="fw-bold small">${item.name}</div>
          <div class="text-muted" style="font-size: 0.75rem;">Ukuran: ${item.size} EU</div>
          <div class="fw-semibold small mt-1" style="color: #0284c7;">${formatRupiah(item.price)}</div>
          <div class="d-flex align-items-center gap-2 mt-2">
            <button class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateCartQty('${item.key}', -1)">-</button>
            <span class="small fw-bold">${item.qty}</span>
            <button class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateCartQty('${item.key}', 1)">+</button>
          </div>
        </div>
        <button class="btn btn-link text-danger p-0" onclick="removeCartItem('${item.key}')" aria-label="Hapus item">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `,
    )
    .join("");
}

function openCheckoutFormModal() {
  if (cart.length === 0) {
    alert(
      "Shopping bag Anda masih kosong. Silakan pilih sepatu terlebih dahulu.",
    );
    return;
  }

  const summaryEl = document.getElementById("checkoutOrderSummary");
  const totalEl = document.getElementById("checkoutModalTotal");
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (summaryEl) {
    summaryEl.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="d-flex justify-content-between py-1 ${idx > 0 ? "border-top border-light" : ""}">
          <div>
            <strong>${idx + 1}. ${item.name}</strong>
            <span class="text-muted">(Size ${item.size} EU) × ${item.qty}</span>
          </div>
          <span class="fw-semibold">${formatRupiah(item.price * item.qty)}</span>
        </div>
      `,
      )
      .join("");
  }

  if (totalEl) {
    totalEl.textContent = formatRupiah(totalPrice);
  }

  const cartOffcanvasEl = document.getElementById("cartOffcanvas");
  bootstrap.Offcanvas.getInstance(cartOffcanvasEl)?.hide();

  const checkoutModalEl = document.getElementById("checkoutFormModal");
  bootstrap.Modal.getOrCreateInstance(checkoutModalEl).show();
}

// =========================================
// 7. INISIALISASI DOM LISTENERS
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();

  // Filter Gender
  document
    .querySelectorAll("#genderFilters .filter-sidebar-btn")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedGender = btn.dataset.gender;
        document
          .querySelectorAll("#genderFilters .filter-sidebar-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts();
      });
    });

  // Filter Style
  document.querySelectorAll("#styleFilters .style-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStyle = btn.dataset.style;
      document
        .querySelectorAll("#styleFilters .style-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    });
  });

  // Search Input
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Sort Select
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortOrder = e.target.value;
      renderProducts();
    });
  }

  // Reset Filter Button
  const resetBtn = document.getElementById("resetFilterBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }

  // Tambah ke Keranjang dari Modal
  const modalAddBtn = document.getElementById("modalAddToCartBtn");
  if (modalAddBtn) {
    modalAddBtn.addEventListener("click", () => {
      if (!currentModalProduct) return;
      addToCart(currentModalProduct, selectedModalSize);

      const modalEl = document.getElementById("productModal");
      bootstrap.Modal.getInstance(modalEl)?.hide();

      const offcanvasEl = document.getElementById("cartOffcanvas");
      bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).show();
    });
  }

  // Tombol "Pesan Sekarang" di Modal -> masukkan produk & ukuran terpilih lalu buka Form Pesanan
  const modalOrderNowBtn = document.getElementById("modalOrderNowBtn");
  if (modalOrderNowBtn) {
    modalOrderNowBtn.addEventListener("click", () => {
      if (!currentModalProduct) return;
      addToCart(currentModalProduct, selectedModalSize);

      const modalEl = document.getElementById("productModal");
      bootstrap.Modal.getInstance(modalEl)?.hide();

      openCheckoutFormModal();
    });
  }

  // Klik tombol Checkout di Offcanvas -> buka Form Pengisian Pesanan dulu
  const checkoutWaBtn = document.getElementById("checkoutWaBtn");
  if (checkoutWaBtn) {
    checkoutWaBtn.addEventListener("click", openCheckoutFormModal);
  }

  // Submit Form Pesanan -> susun berita pesanan & kirim ke WhatsApp
  const orderCheckoutForm = document.getElementById("orderCheckoutForm");
  if (orderCheckoutForm) {
    orderCheckoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (cart.length === 0) return;

      const customerName = document
        .getElementById("orderCustomerName")
        .value.trim();
      const customerPhone = document
        .getElementById("orderCustomerPhone")
        .value.trim();
      const customerAddress = document
        .getElementById("orderCustomerAddress")
        .value.trim();
      const shippingMethod = document.getElementById(
        "orderShippingMethod",
      ).value;
      const paymentMethod = document.getElementById("orderPaymentMethod").value;
      const notes = document.getElementById("orderNotes").value.trim() || "-";

      const itemLines = cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.brand})\n   Ukuran: ${item.size} EU | Jumlah: ${item.qty} pcs\n   Subtotal: ${formatRupiah(item.price * item.qty)}`,
      );

      const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

      const waMessage = [
        "*FORM PESANAN BARU — NADA SPORT*",
        "================================",
        "*DATA PEMESAN*",
        `• Nama: ${customerName}`,
        `• No. WA: ${customerPhone}`,
        `• Alamat: ${customerAddress}`,
        "",
        "*RINCIAN SEPATU*",
        itemLines.join("\n"),
        "",
        "*PENGIRIMAN & PEMBAYARAN*",
        `• Pengiriman: ${shippingMethod}`,
        `• Pembayaran: ${paymentMethod}`,
        `• Catatan: ${notes}`,
        "--------------------------------",
        `*TOTAL TAGIHAN: ${formatRupiah(totalPrice)}*`,
        "",
        "Mohon konfirmasi ketersediaan stok dan instruksi pembayaran. Terima kasih!",
      ].join("\n");

      window.open(
        `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`,
        "_blank",
      );

      const checkoutModalEl = document.getElementById("checkoutFormModal");
      bootstrap.Modal.getInstance(checkoutModalEl)?.hide();
      orderCheckoutForm.reset();
    });
  }

  // Form Konsultasi Kontak WhatsApp
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const msg = document.getElementById("contactMessage").value.trim();
      const text = `Halo Footwear Specialist SoleCraft,\nNama: ${name}\nPertanyaan: ${msg}`;
      window.open(
        `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
        "_blank",
      );
    });
  }

  // Tutup otomatis menu navbar di HP setelah link diklik
  document.querySelectorAll("#navbarNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const navbarCollapse = document.getElementById("navbarNav");
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
      }
    });
  });
});
