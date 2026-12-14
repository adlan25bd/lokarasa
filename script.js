// Navigasi mobile
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Filter kategori pada halaman menu
const filterButtons = document.querySelectorAll(".category-pill");
const productCards = document.querySelectorAll(".menu-grid .product-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    productCards.forEach((card) => {
      const show = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !show);
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("messageForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const nomor = document.getElementById("nomor").value;
        const subjek = document.getElementById("subjek").value;
        const pesan = document.getElementById("pesan").value;

        const isiPesan =
            "Halo Lokarasa!\n\n" +
            "Nama: " + nama + "\n" +
            "Nomor WhatsApp: " + nomor + "\n" +
            "Subjek: " + subjek + "\n" +
            "Pesan: " + pesan;

        const nomorAdmin = "62817735210";
        const url = "https://wa.me/" + nomorAdmin +
            "?text=" + encodeURIComponent(isiPesan);

        window.open(url, "_blank");
    });
});
