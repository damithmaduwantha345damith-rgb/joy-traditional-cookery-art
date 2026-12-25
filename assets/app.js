const WHATSAPP_PRIMARY = "94716085945";
const BUSINESS_EMAIL = "habaranajoytraditional@gmail.com";

const GALLERY_ITEMS = [
  { file: "IMG-20261223-WA0106.jpg", cat: "venue", alt: "Entrance and thatched pavilion", desc: "Our thatched open-air pavilion in Kashyapagama, Habarana—surrounded by calm greenery." },
  { file: "1000709554.jpg", cat: "venue", alt: "Garden pathway to the cookery pavilion", desc: "Shaded garden path leading guests into the traditional cookery space." },
  { file: "IMG-20261129-WA0008.jpg", cat: "venue", alt: "Interior view and welcome banner", desc: "Warm village interior set up for cookery classes and dining." },
  { file: "IMG-20261223-WA0022.jpg", cat: "venue", alt: "Guests walking with water lilies", desc: "A peaceful arrival moment inspired by Sri Lankan village ponds." },
  { file: "IMG-20261223-WA0024.jpg", cat: "venue", alt: "Floral welcome upon arrival", desc: "Traditional floral greeting for every guest arriving at Joy." },
  { file: "IMG-20261223-WA0012.jpg", cat: "venue", alt: "Rolled welcome towels", desc: "Thoughtful hospitality touches prepared before the session begins." },
  { file: "IMG-20261223-WA0062.jpg", cat: "venue", alt: "Welcome tea and jaggery in clay cups", desc: "Warm herbal tea served with jaggery in clay cups." },
  { file: "IMG-20261223-WA0089.jpg", cat: "venue", alt: "Local crafts and souvenirs", desc: "Handmade local craft details celebrating rural Sri Lankan artistry." },
  { file: "IMG-20261223-WA0057.jpg", cat: "cooking", alt: "Fresh Sri Lankan vegetables and herbs", desc: "Fresh local greens, vegetables, and leaves ready for preparation." },
  { file: "IMG-20261223-WA0087.jpg", cat: "cooking", alt: "Traditional Sri Lankan spices tray", desc: "Roasted spices, curry leaves, cinnamon, and turmeric that shape our flavors." },
  { file: "IMG-20261223-WA0017.jpg", cat: "cooking", alt: "Traditional stone grinder", desc: "Grinding fresh pastes the traditional way on a stone slab." },
  { file: "IMG-20261223-WA0048.jpg", cat: "cooking", alt: "Hands-on coconut scraping experience", desc: "Guests trying traditional coconut scraping during the class." },
  { file: "2026_12_18_12_39_26_IMG_5983.jpg", cat: "cooking", alt: "Vegetable preparation during class", desc: "Step-by-step prep work guided by our local cooks." },
  { file: "IMG-20261223-WA0018.jpg", cat: "cooking", alt: "Traditional wood-fire clay pot cooking", desc: "Slow-simmering curries in clay pots over firewood." },
  { file: "IMG-20261223-WA0013.jpg", cat: "cooking", alt: "Steaming jackfruit curry on firewood", desc: "Classic Sri Lankan jackfruit curry bubbling over open flame." },
  { file: "IMG-20261223-WA0016.jpg", cat: "cooking", alt: "Clay pot simmering over open flame", desc: "Rich aroma and color building naturally in seasoned clayware." },
  { file: "IMG-20261223-WA0113.jpg", cat: "feast", alt: "Full clay-pot Sri Lankan rice and curry spread", desc: "A complete traditional rice and curry spread served in clay pots." },
  { file: "IMG-20261223-WA0010.jpg", cat: "feast", alt: "Traditional clay bowls with coconut shell spoons", desc: "Authentic tableware pairing clay bowls with coconut-shell spoons." },
  { file: "IMG-20261223-WA0112.jpg", cat: "feast", alt: "Guests serving rice from clay pots", desc: "Sharing warm food straight from the pots around the table." },
  { file: "2026_12_18_12_41_11_IMG_5987.jpg", cat: "feast", alt: "Tasting authentic Sri Lankan dishes", desc: "First taste of dishes cooked by hand during the session." },
  { file: "2026_12_18_11_12_46_IMG_5937.jpg", cat: "feast", alt: "Dining table welcome drinks", desc: "Refreshing drinks set out for restaurant and class guests." },
  { file: "2026_12_18_16_29_37_IMG_6023.jpg", cat: "feast", alt: "Family enjoying lunch at Joy Cookery", desc: "Families relaxing together over a traditional Habarana lunch." },
  { file: "3.jpg", cat: "feast", alt: "Guests wearing traditional sarongs", desc: "Cultural moments in traditional Sri Lankan attire." },
  { file: "1_upscayl_1x_upscayl-lite-4x.jpg", cat: "feast", alt: "Hosts and guests group photo", desc: "Memories captured with our hosts at the end of the experience." }
];

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("visible"));
}

const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid) {
  let visiblePhotos = [...GALLERY_ITEMS];
  let currentIdx = 0;

  function renderGallery(filter = "all") {
    visiblePhotos = filter === "all" ? [...GALLERY_ITEMS] : GALLERY_ITEMS.filter(p => p.cat === filter);
    galleryGrid.innerHTML = visiblePhotos.map((p, i) => `
      <div class="g-item" data-index="${i}" data-caption="${p.alt}">
        <img src="images/${p.file}" alt="${p.alt}" loading="lazy" />
      </div>
    `).join("");
  }
  renderGallery();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCat = document.getElementById("lbCat");
  const lbDesc = document.getElementById("lbDesc");
  const lbCount = document.getElementById("lbCount");

  function openLightbox(idx) {
    if (!visiblePhotos.length) return;
    currentIdx = (idx + visiblePhotos.length) % visiblePhotos.length;
    const item = visiblePhotos[currentIdx];
    lbImg.src = "images/" + item.file;
    lbImg.alt = item.alt;
    if (lbCat) lbCat.textContent = item.cat;
    if (lbDesc) lbDesc.textContent = item.desc;
    if (lbCount) lbCount.textContent = `${currentIdx + 1} / ${visiblePhotos.length}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  galleryGrid.addEventListener("click", e => {
    const card = e.target.closest(".g-item");
    if (card) openLightbox(Number(card.dataset.index));
  });
  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(currentIdx - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(currentIdx + 1));
  lightbox?.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentIdx - 1);
    if (e.key === "ArrowRight") openLightbox(currentIdx + 1);
  });
}

const bookingForm = document.getElementById("bookingForm");
const waBtn = document.getElementById("waBtn");
const emailBtn = document.getElementById("emailBtn");
if (bookingForm && waBtn && emailBtn) {
  function buildSummary() {
    const nameEl = document.getElementById("guestName");
    if (!nameEl.value.trim()) { nameEl.focus(); alert("Please enter your name."); return null; }
    return [
      "Booking Inquiry - Joy Traditional Cookery Art and Restaurants",
      "Location: No 197, Kashyapagama, Habarana",
      `Name: ${nameEl.value.trim()}`,
      `Email: ${document.getElementById("guestEmail").value.trim() || "-"}`,
      `Preferred Date: ${document.getElementById("visitDate").value || "-"}`,
      `Guests: ${document.getElementById("guestsCount").value || "1"}`,
      `Experience: ${document.getElementById("experienceType").value}`,
      `Notes: ${document.getElementById("notes").value.trim() || "-"}`
    ].join("\n");
  }
  waBtn.addEventListener("click", () => {
    const summary = buildSummary();
    if (!summary) return;
    window.open(`https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(summary)}`, "_blank", "noopener");
  });
  emailBtn.addEventListener("click", () => {
    const summary = buildSummary();
    if (!summary) return;
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent("Booking Inquiry - Joy Traditional Cookery Art")}&body=${encodeURIComponent(summary)}`;
  });
}