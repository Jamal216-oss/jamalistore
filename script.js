document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const productSearch = document.getElementById("productSearch");
  const productGrid = document.getElementById("productGrid");
  const allProductsBtn = document.getElementById("viewAllProductsBtn");
  const toastContainer = document.getElementById("toastContainer");

  const availableImages = [];
  for (let i = 1; i <= 40; i++) {
    availableImages.push(`images/bb${i}.jpg`);
  }
  for (let i = 1; i <= 25; i++) {
    availableImages.push(`images/ss${i}.jpg`);
  }

  function showToast(message, duration = 3200) {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      siteNav.classList.toggle("open");
      const expanded = siteNav.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", expanded.toString());
    });
  }

  if (productSearch && productGrid) {
    productSearch.addEventListener("input", function (event) {
      const query = event.target.value.toLowerCase();
      const cards = productGrid.querySelectorAll(".product-card");

      cards.forEach((card) => {
        const name = card.getAttribute("data-name") || "";
        const category = card.getAttribute("data-category") || "";
        const visible = name.toLowerCase().includes(query) || category.toLowerCase().includes(query);
        card.style.display = visible ? "grid" : "none";
      });
    });
  }

  function createModal() {
    const modal = document.createElement("div");
    modal.className = "modal";

    modal.innerHTML = `
      <div class="modal-content" role="dialog" aria-modal="true">
        <button class="close-modal" style="float:right">Close</button>
        <div class="gallery-main"><img src="" alt="gallery main" /></div>
        <div class="gallery-thumbs"></div>
        <div class="all-products-header" style="display:none">
          <h3 class="all-products-title">All products available</h3>
          <p>Select a product image to view it larger or request it.</p>
        </div>
        <div class="all-products-list" style="display:none"></div>
        <hr />
        <div class="request-container" style="display:none">
          <form class="request-form">
            <h3>Request product</h3>
            <label>Product</label>
            <input name="product" readonly />
            <label>Your name</label>
            <input name="name" placeholder="Your full name" required />
            <label>Phone</label>
            <input name="phone" placeholder="+255..." required />
            <label>Message</label>
            <textarea name="message" rows="3" placeholder="Request details, size, variant..."></textarea>
            <div class="contact-block">Phone: +255678179280 • Email: jamaliswalehe60@gmail.com</div>
            <div class="request-row">
              <button type="submit" class="btn btn-primary">Send request</button>
            </div>
          </form>
        </div>
      </div>`;

    document.body.appendChild(modal);
    return modal;
  }

  const modal = createModal();
  const modalContent = modal.querySelector(".modal-content");
  const galleryMain = modal.querySelector(".gallery-main");
  const galleryMainImg = modal.querySelector(".gallery-main img");
  const galleryThumbs = modal.querySelector(".gallery-thumbs");
  const allProductsHeader = modal.querySelector(".all-products-header");
  const allProductsTitle = modal.querySelector(".all-products-title");
  const allProductsContainer = modal.querySelector(".all-products-list");
  const requestContainer = modal.querySelector(".request-container");
  const closeModalBtn = modal.querySelector(".close-modal");
  const requestForm = modal.querySelector(".request-form");

  function resetModalView() {
    galleryMainImg.src = "";
    galleryMainImg.alt = "";
    galleryThumbs.innerHTML = "";
    galleryThumbs.style.display = "none";
    galleryMain.style.display = "none";
    allProductsHeader.style.display = "none";
    allProductsContainer.style.display = "none";
    requestContainer.style.display = "none";
  }

  function openGallery(images, title) {
    resetModalView();
    requestContainer.style.display = "none";
    allProductsHeader.style.display = "none";
    allProductsContainer.style.display = "none";
    galleryMain.style.display = "block";
    galleryThumbs.style.display = "flex";
    galleryThumbs.innerHTML = "";

    const list = images.split(",").map((s) => s.trim()).filter(Boolean);
    if (list.length === 0) return;
    galleryMainImg.src = list[0];
    galleryMainImg.alt = title;

    list.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${title} image ${i + 1}`;
      if (i === 0) img.classList.add("active");
      img.addEventListener("click", () => {
        galleryMainImg.src = src;
        galleryMainImg.alt = `${title} image ${i + 1}`;
        galleryThumbs.querySelectorAll("img").forEach((n) => n.classList.remove("active"));
        img.classList.add("active");
      });
      galleryThumbs.appendChild(img);
    });

    modal.classList.add("open");
    showToast(`Opened gallery for ${title}`);
  }

  function openRequest(productName, priceText) {
    resetModalView();
    requestContainer.style.display = "block";
    const form = requestContainer.querySelector(".request-form");
    form.product.value = productName + (priceText ? ` — ${priceText}` : "");
    modal.classList.add("open");
    showToast(`Request form opened for ${productName}`);
  }

  function openAllProducts() {
    resetModalView();
    allProductsHeader.style.display = "block";
    allProductsContainer.style.display = "grid";
    allProductsTitle.textContent = `All products available (${availableImages.length})`;
    allProductsContainer.innerHTML = "";

    availableImages.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Product image ${index + 1}`;
      img.addEventListener("click", () => {
        openGallery(src, `Product image ${index + 1}`);
      });
      allProductsContainer.appendChild(img);
    });

    modal.classList.add("open");
    showToast("All products available are now visible.");
  }

  closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  document.querySelectorAll(".product-gallery").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const images = card.getAttribute("data-images") || "";
      const name = card.getAttribute("data-name") || "";
      openGallery(images, name);
    });
  });

  document.querySelectorAll(".product-request").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.getAttribute("data-name") || "";
      const variant = card.querySelector(".variant-select");
      let priceText = "";
      if (variant) {
        const opt = variant.options[variant.selectedIndex];
        priceText = opt ? opt.text : "";
      } else {
        const priceNode = card.querySelector(".price");
        priceText = priceNode ? priceNode.textContent : "";
      }
      openRequest(name, priceText);
    });
  });

  if (allProductsBtn) {
    allProductsBtn.addEventListener("click", openAllProducts);
  }

  if (requestForm) {
    requestForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const data = new FormData(requestForm);
      const product = data.get("product");
      const name = data.get("name");
      const phone = data.get("phone");
      const message = data.get("message");
      const subject = encodeURIComponent(`Product request: ${product}`);
      const body = encodeURIComponent(`Product: ${product}\nName: ${name}\nPhone: ${phone}\nMessage:\n${message}\n\nContact phone: +255678179280`);
      const mailto = `mailto:jamaliswalehe60@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailto;
      showToast("Request template opened in your mail app.");
    });
  }

  document.querySelectorAll(".variant-select").forEach((select) => {
    select.addEventListener("change", () => {
      const card = select.closest(".product-card");
      const priceText = select.options[select.selectedIndex].text;
      const priceNode = card.querySelector(".price");
      if (priceNode) priceNode.textContent = priceText.split(" — ").pop();
    });
  });
});
