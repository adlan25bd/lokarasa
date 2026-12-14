/* ==========================================================================
   LOKARASA - Interactive Features & Google Analytics Event Tracking
   ========================================================================== */

const WHATSAPP_NUMBER = "62817735210"; // Nomor WhatsApp Lokarasa (0817735210)

// Helper aman untuk mengirim event ke Google Analytics (gtag)
function trackGAEvent(eventName, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. WhatsApp Order Modal ("pesan sekarang")
  const modalBackdrop = document.getElementById("orderModalBackdrop");
  const modalMenuName = document.getElementById("modalMenuName");
  const modalMenuPrice = document.getElementById("modalMenuPrice");
  const orderForm = document.getElementById("waOrderForm");
  const closeModalBtn = document.getElementById("closeOrderModal");

  let currentOrder = { name: "", price: "" };

  document.querySelectorAll(".btn-pesan").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name || "Menu Lokarasa";
      const price = btn.dataset.price || "";
      currentOrder = { name, price };

      trackGAEvent("select_item", {
        item_name: name,
        price: price,
        currency: "IDR"
      });

      if (modalBackdrop && modalMenuName && modalMenuPrice) {
        modalMenuName.textContent = name;
        modalMenuPrice.textContent = price;
        modalBackdrop.classList.add("open");
      } else {
        const text = encodeURIComponent(
          `Halo Lokarasa! Saya ingin memesan:\n• Menu: ${name}\n• Harga: ${price}\n\nMohon info ketersediaannya ya.`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
      }
    });
  });

  if (closeModalBtn && modalBackdrop) {
    closeModalBtn.addEventListener("click", () => {
      modalBackdrop.classList.remove("open");
    });
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) modalBackdrop.classList.remove("open");
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const customerName = document.getElementById("custName").value.trim();
      const customerQty = document.getElementById("custQty").value.trim() || "1";
      const customerNotes = document.getElementById("custNotes").value.trim();

      trackGAEvent("begin_checkout", {
        item_name: currentOrder.name,
        quantity: customerQty,
        price: currentOrder.price
      });

      const msg =
        `Halo Lokarasa! Saya ingin memesan:\n` +
        `• Nama Pemesan: ${customerName}\n` +
        `• Menu: ${currentOrder.name} (${currentOrder.price})\n` +
        `• Jumlah: ${customerQty} porsi/paket\n` +
        (customerNotes ? `• Catatan: ${customerNotes}\n` : "") +
        `\nTerima kasih!`;

      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
        "_blank"
      );
      modalBackdrop.classList.remove("open");
      orderForm.reset();
    });
  }

  // 2. Category Filter on Menu Page (Nasi Arab / Masakan Nusantara / Masakan Western / Semua)
  const catButtons = document.querySelectorAll(".category-pill-btn");
  const menuCards = document.querySelectorAll(".menu-card[data-category]");

  if (catButtons.length && menuCards.length) {
    catButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedCat = btn.dataset.category;
        const isAlreadyActive = btn.classList.contains("active");

        catButtons.forEach((b) => b.classList.remove("active"));

        if (isAlreadyActive) {
          // Klik ulang kategori aktif akan menampilkan semua menu kembali
          menuCards.forEach((card) => (card.style.display = "flex"));
          trackGAEvent("filter_menu", { category: "all" });
        } else {
          btn.classList.add("active");
          menuCards.forEach((card) => {
            if (card.dataset.category === selectedCat) {
              card.style.display = "flex";
            } else {
              card.style.display = "none";
            }
          });
          trackGAEvent("filter_menu", { category: selectedCat });
        }
      });
    });
  }

  // 3. Feedback Form on Kontak Page ("Kritik dan Saran")
  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("fbNama").value.trim();
      const email = document.getElementById("fbEmail").value.trim();
      const pesan = document.getElementById("fbPesan").value.trim();

      trackGAEvent("generate_lead", {
        form_name: "kritik_dan_saran",
        sender_name: nama
      });

      const waText =
        `Halo Lokarasa, berikut Kritik & Saran dari website:\n` +
        `• Nama: ${nama}\n` +
        `• Email: ${email}\n` +
        `• Pesan: ${pesan}`;

      alert("Terima kasih atas kritik dan saran Anda! Pesan Anda akan diteruskan ke tim Lokarasa.");
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`,
        "_blank"
      );
      feedbackForm.reset();
    });
  }

  // 4. Track Social Media & External Clicks
  document.querySelectorAll("[data-ga-social]").forEach((link) => {
    link.addEventListener("click", () => {
      trackGAEvent("social_click", {
        platform: link.dataset.gaSocial
      });
    });
  });
});
