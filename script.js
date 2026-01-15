// ===========================
// NAVIGATION TOGGLE
// ===========================
const navToggler = document.getElementById("navToggler");
const navbar = document.getElementById("navbar");
const overlay = document.getElementById("overlay");
const navLinks = document.querySelectorAll(".navbar-link");

// Toggle menu
navToggler.addEventListener("click", () => {
  navToggler.classList.toggle("active");
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.style.overflow = navbar.classList.contains("active")
    ? "hidden"
    : "";
});

// Close menu when clicking overlay
overlay.addEventListener("click", () => {
  navToggler.classList.remove("active");
  navbar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

// Close menu when clicking nav link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggler.classList.remove("active");
    navbar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";

    // Update active link
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// ===========================
// HEADER SCROLL EFFECT
// ===========================
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===========================
// SEARCH TABS
// ===========================
const searchTabs = document.querySelectorAll(".search-tab");

searchTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    searchTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// ===========================
// FAVORITE BUTTONS
// ===========================
const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
  });
});

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offset = header ? header.offsetHeight : 0;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset - 10;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// Video handling
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("welcomeVideo");

  video.addEventListener("error", function (e) {
    console.error("Error loading video:", e);
    video.innerHTML = "Error loading video. Please try again later.";
  });
});

// Video player initialization
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("welcomeVideo");

  if (video) {
    // Check if video can play
    video.addEventListener("loadedmetadata", function () {
      console.log("Video metadata loaded successfully");
    });

    // Log any errors
    video.addEventListener("error", function (e) {
      console.error("Error loading video:", video.error);
    });

    // Add play/pause functionality
    video.addEventListener("click", function () {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });
  }
});

/* ===========================
   Gallery modal functionality
   =========================== */
document.addEventListener("DOMContentLoaded", () => {
  const propertyGalleries = [
    {
      folder: "assets/images/properties/philippines/property1",
      images: ["main.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    },
    {
      folder: "assets/images/properties/canada/property1",
      images: ["main.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    },
    {
      folder: "assets/images/properties/texas/property1",
      images: ["main.jpg", "1.jpg", "2.jpg", "3.jpg", "4.jpg"],
    },
    // add more property entries as needed (keep indices in sync with openGallery calls)
  ];

  const galleryModal = document.getElementById("galleryModal");
  const galleryImage = document.getElementById("galleryImage");
  const galleryThumbnails = document.getElementById("galleryThumbnails");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");
  const galleryClose = document.getElementById("galleryClose");
  const currentImageEl = document.getElementById("currentImage");
  const totalImagesEl = document.getElementById("totalImages");

  let currentPropertyIndex = 0;
  let currentImageIndex = 0;

  // expose to global so onclick in HTML works
  window.openGallery = function (propertyIndex, startIndex = 0) {
    const property = propertyGalleries[propertyIndex];
    if (!property) {
      console.warn("Gallery not found for", propertyIndex);
      return;
    }

    const images = property.images
      .slice(0, 5)
      .map((name) => `${property.folder}/${name}`);
    currentPropertyIndex = propertyIndex;
    currentImageIndex = Math.max(0, Math.min(startIndex, images.length - 1));

    // set main image and counters
    galleryImage.src = images[currentImageIndex];
    currentImageEl.textContent = currentImageIndex + 1;
    totalImagesEl.textContent = images.length;

    // thumbnails
    galleryThumbnails.innerHTML = "";
    images.forEach((src, idx) => {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.className =
        "gallery-thumbnail" + (idx === currentImageIndex ? " active" : "");
      thumb.alt = `Thumbnail ${idx + 1}`;
      thumb.dataset.index = idx;
      thumb.addEventListener("click", () => showGalleryImage(idx));
      galleryThumbnails.appendChild(thumb);
    });

    // open modal
    galleryModal.style.display = "block";
    galleryModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  function showGalleryImage(index) {
    const property = propertyGalleries[currentPropertyIndex];
    if (!property) return;
    const images = property.images
      .slice(0, 5)
      .map((n) => `${property.folder}/${n}`);
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    currentImageIndex = index;
    galleryImage.src = images[currentImageIndex];
    currentImageEl.textContent = currentImageIndex + 1;
    document.querySelectorAll(".gallery-thumbnail").forEach((t, i) => {
      t.classList.toggle("active", i === currentImageIndex);
    });
  }

  function nextGalleryImage() {
    showGalleryImage(currentImageIndex + 1);
  }
  function prevGalleryImage() {
    showGalleryImage(currentImageIndex - 1);
  }

  function closeGallery() {
    galleryModal.style.display = "none";
    galleryModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    galleryImage.src = "";
    galleryThumbnails.innerHTML = "";
  }

  // Events
  if (galleryNext) galleryNext.addEventListener("click", nextGalleryImage);
  if (galleryPrev) galleryPrev.addEventListener("click", prevGalleryImage);
  if (galleryClose) galleryClose.addEventListener("click", closeGallery);

  document.addEventListener("keydown", (e) => {
    if (!galleryModal || galleryModal.style.display !== "block") return;
    if (e.key === "ArrowRight") nextGalleryImage();
    if (e.key === "ArrowLeft") prevGalleryImage();
    if (e.key === "Escape") closeGallery();
  });

  // close when clicking backdrop (outside content)
  galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal) closeGallery();
  });
});

// ===========================
// FILTERS
// ===========================
document.addEventListener("DOMContentLoaded", function () {
  const priceFilter = document.getElementById("priceFilter");
  const dateFilter = document.getElementById("dateFilter");
  const locationFilter = document.getElementById("locationFilter");

  function handleFilters() {
    const price = priceFilter.value;
    const date = dateFilter.value;
    const location = locationFilter.value;

    // Add your filtering logic here
    console.log("Filters:", { price, date, location });
  }

  priceFilter.addEventListener("change", handleFilters);
  dateFilter.addEventListener("change", handleFilters);
  locationFilter.addEventListener("change", handleFilters);
});
