// 1. Preloader Logic
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  }, 1000); // Durasi loading palsu
});

// 2. Navbar Scroll Effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("shadow-sm");
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
  } else {
    navbar.classList.remove("shadow-sm");
    navbar.style.background = "rgba(255, 255, 255, 0.9)";
  }
});

// 3. Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Hapus class active dari semua tombol
    filterBtns.forEach((b) => b.classList.remove("active"));
    // Tambah class active ke tombol yang diklik
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    portfolioItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "block";
        setTimeout(() => item.classList.add("active"), 100); // Re-trigger animasi
      } else {
        item.style.display = "none";
        item.classList.remove("active");
      }
    });
  });
});

// 4. Lightbox Function
function openLightbox(element) {
  // Mencari gambar img di dalam parent elemen tombol
  const imgElement = element.parentElement.parentElement.querySelector("img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightbox.style.display = "flex";
  lightboxImg.src = imgElement.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// 5. Fade Up Animation on Scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

// 6. Contact Form Email Logic
function sendEmail() {
  const name = document.getElementById("contactName").value;
  const phone = document.getElementById("contactPhone").value;
  const service = document.getElementById("contactService").value;
  const message = document.getElementById("contactMessage").value;

  const subject = `Inquiry: ${name} - ${service}`;
  const body = `Nama: ${name}%0D%0ANo HP: ${phone}%0D%0ALayanan: ${service}%0D%0APesan: ${message}`;

  window.location.href = `mailto:hello@gendumakeup.com?subject=${subject}&body=${body}`;
}
