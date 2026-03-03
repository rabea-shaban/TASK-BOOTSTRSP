function showMenu() {
  // عرض المنيو
  document.getElementById("menuView").style.display = "block";
  document.getElementById("categoryView").style.display = "none";

  // نقل اللون
  document.getElementById("menuTabBtn").classList.add("active-tab");
  document.getElementById("catTabBtn").classList.remove("active-tab");
}

function showCategories() {
  // عرض الكاتيجوري
  document.getElementById("menuView").style.display = "none";
  document.getElementById("categoryView").style.display = "block";

  // نقل اللون
  document.getElementById("menuTabBtn").classList.remove("active-tab");
  document.getElementById("catTabBtn").classList.add("active-tab");
}

// Image Change
function changeImage(el) {
  document.getElementById("mainImage").src = el.src;

  document.querySelectorAll(".thumb").forEach((img) => {
    img.classList.remove("active");
  });

  el.classList.add("active");
}

// Quantity

let qty = 1;

function increaseQty() {
  qty++;
  document.getElementById("qty").innerText = qty;
}

function decreaseQty() {
  if (qty > 1) {
    qty--;
    document.getElementById("qty").innerText = qty;
  }
}

var swiper = new Swiper(".relatedSwiper", {
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    320: { slidesPerView: 1 },
    576: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    992: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
  },
});
