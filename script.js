/* ====================================================
   SMALL HELPER: TOAST
   ==================================================== */
function showToast(msg, duration = 2200) {
  const t = document.createElement("div");
  t.className = "custom-toast";
  t.textContent = msg;
  document.body.appendChild(t);

  requestAnimationFrame(() => t.classList.add("show"));

  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(()=> t.remove(), 300);
  }, duration);
}

/* ====================================================
   PRELOADER
   ==================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");

  // keamanan: pastikan elemen ada
  if (!preloader) return;

  // tunggu sebentar biar smooth
  setTimeout(() => {
    preloader.setAttribute("aria-hidden", "true");
  }, 400);
});


/* ====================================================
   RIPPLE EFFECT
   ==================================================== */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".ripple");
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const ink = document.createElement("span");
  ink.className = "ripple-ink";

  const size = Math.max(rect.width, rect.height)*1.2;
  ink.style.width = ink.style.height = `${size}px`;
  ink.style.left = (e.clientX - rect.left - size/2)+"px";
  ink.style.top  = (e.clientY - rect.top  - size/2)+"px";

  btn.appendChild(ink);
  setTimeout(() => ink.remove(), 650);
});

/* ====================================================
   PESAN BUTTON — FLASH + TOAST
   ==================================================== */
const pesanBtn = document.getElementById("pesanBtn");
if (pesanBtn) {
  pesanBtn.addEventListener("click", () => {
    const prev = document.body.style.backgroundColor;
    document.body.style.transition = "background .35s";
    document.body.style.backgroundColor = "#f0f7ff";

    setTimeout(() => document.body.style.backgroundColor = prev, 300);
    showToast("Pesan ditampilkan ✅", 1600);
  });
}

/* ====================================================
   SCROLL REVEAL (Fade-in)
   ==================================================== */
const fadeEls = document.querySelectorAll(".fade-in");
if (fadeEls.length) {
  const revealObs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if (ent.isIntersecting) {
        ent.target.classList.add("visible");
        revealObs.unobserve(ent.target);
      }
    });
  },{ threshold:0.12 });

  fadeEls.forEach(el=> revealObs.observe(el));
}

/* ====================================================
   MODE TOGGLE + SAVE PREF
   ==================================================== */
(function initTheme(){
  const modeBtn = document.getElementById("modeToggle");
  if (!modeBtn) return;

  const icon = modeBtn.querySelector("i");

  modeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    if (icon) {
      icon.classList.toggle("fa-sun");
      icon.classList.toggle("fa-moon");
    }
    try {
      localStorage.setItem("pref-theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
    }catch(e){}
  });

  try {
    const pref = localStorage.getItem("pref-theme");
    if (pref === "dark") {
      document.body.classList.add("dark");
      if (icon) icon.classList.replace("fa-moon","fa-sun");
    }
  }catch(e){}

  try {
    if (!localStorage.getItem("pref-theme")) {
      const h = new Date().getHours();
      if (h >= 18 || h < 5) {
        document.body.classList.add("dark");
        if (icon) icon.classList.replace("fa-moon","fa-sun");
      }
    }
  }catch(e){}
})();

/* ====================================================
   SCROLL TO TOP BUTTON
   ==================================================== */
const scrollBtn = document.getElementById("scrollTopBtn");
if (scrollBtn) {
  const toggle = () =>
    window.scrollY > 200 ? scrollBtn.classList.add("show")
                         : scrollBtn.classList.remove("show");

  window.addEventListener("scroll", toggle);
  window.addEventListener("load", toggle);

  scrollBtn.addEventListener("click",()=>{
    window.scrollTo({ top:0, behavior:"smooth" });
  });
}

/* ====================================================
   T Y P I N G   E F F E C T
   ==================================================== */
(function typingEffect(){
  const tEl = document.getElementById("typing");
  if (!tEl) return;

  const texts = [
    "Mahasiswa Sistem Informasi",
    "Calon Web Developer",
    "Penyuka Billiard & Teknologi"
  ];

  let i = 0, j = 0;

  function type(){
    const now = texts[i];
    if (j < now.length){
      tEl.textContent += now.charAt(j++);
      setTimeout(type,80);
    } else {
      setTimeout(erase,1200);
    }
  }

  function erase(){
    const now = texts[i];
    if (j > 0){
      tEl.textContent = now.substring(0, j-1);
      j--;
      setTimeout(erase,40);
    } else {
      i = (i+1) % texts.length;
      setTimeout(type,300);
    }
  }

  type();
})();

/* ====================================================
   PROFILE CARD 3D TILT + FOTO PROFIL CLICK
   ==================================================== */
document.querySelectorAll(".profile-card").forEach(el=>{
  el.addEventListener("mousemove",(ev)=>{
    const r = el.getBoundingClientRect();
    const dx = (ev.clientX - (r.left+r.width/2)) / r.width;
    const dy = (ev.clientY - (r.top +r.height/2)) / r.height;
    el.style.transform = `rotateX(${(-dy*6).toFixed(2)}deg) rotateY(${(dx*8).toFixed(2)}deg)`;
  });
  el.addEventListener("mouseleave",()=> el.style.transform="");
});

document.querySelectorAll(".foto-profil").forEach(img=>{
  img.style.cursor="pointer";
  img.addEventListener("click",()=>{
    img.classList.add("animFoto");
    showToast("Halo! Ini foto Luqman 😎",1500);
    setTimeout(()=> img.classList.remove("animFoto"),520);
  });
});

/* ====================================================
   SKILL PROGRESS ANIMATION
   ==================================================== */
const skills = document.querySelectorAll(".skill");
if (skills.length){
  const skillObs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if (ent.isIntersecting){
        const el = ent.target;
        const bar = el.querySelector(".progress-bar");
        const pct = el.dataset.percent || "0";
        if (bar) bar.style.width = pct+"%";
        skillObs.unobserve(el);
      }
    });
  },{threshold:0.35});
  skills.forEach(s=> skillObs.observe(s));
}

/* ====================================================
   CHARACTER COUNTER
   ==================================================== */
const pesanEl = document.getElementById("pesan");
if (pesanEl){
  const counter = document.createElement("small");
  counter.className = "char-count";
  counter.textContent = "(0 karakter)";
  pesanEl.after(counter);

  pesanEl.addEventListener("input",()=>{
    const len = pesanEl.value.length;
    counter.textContent = `(${len} karakter)`;
    counter.style.color = len > 250 ? "#c0392b" : "#6b7280";
  });
}

/* ====================================================
   NAVBAR ACTIVE HIGHLIGHT
   ==================================================== */
(function navHighlighter(){
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".navbar-nav .nav-link");
  if (!sections.length || !links.length) return;

  const map = {};
  links.forEach(a=>{
    const h = a.getAttribute("href");
    if (h && h.startsWith("#")) map[h.slice(1)] = a;
  });

  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      const id = ent.target.id;
      const link = map[id];
      if (!link) return;

      if (ent.isIntersecting){
        links.forEach(x=> x.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },{threshold:0.45});

  sections.forEach(s=> obs.observe(s));
})();

/* ====================================================
   COPY TO CLIPBOARD
   ==================================================== */
document.addEventListener("click",(e)=>{
  const btn = e.target.closest(".copy-btn");
  if (!btn) return;

  const raw = btn.dataset.copy || btn.getAttribute("data-copy") || "";
  const text = raw.replace(/^mailto:/i,"");
  if (!text) return;

  navigator.clipboard?.writeText(text).then(()=>{
    showToast("Tersalin ke clipboard ✅",1500);
  }).catch(()=>{
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Tersalin ke clipboard ✅",1500);
    }catch(e){
      showToast("Gagal menyalin",1500);
    }
    ta.remove();
  });
});

/* ====================================================
   RANDOM MOTIVATION BUTTON
   ==================================================== */
(function addQuoteBtn(){
  const about = document.getElementById("tentang");
  if (!about) return;

  const quotes = [
    "Tetap berproses, jangan terburu-buru.",
    "Konsisten lebih penting daripada cepat.",
    "Ilmu tanpa praktik hanya teori.",
    "Sedikit demi sedikit, lama-lama menjadi bukit.",
    "Teknologi itu belajar seumur hidup!"
  ];

  const btn = document.createElement("button");
  btn.type="button";
  btn.className="btn btn-outline-custom mt-3 ripple";
  btn.textContent="🎯 Tampilkan Motivasi";

  btn.addEventListener("click",()=>{
    const q = quotes[Math.floor(Math.random()*quotes.length)];
    showToast(q,3000);
  });

  about.appendChild(btn);
})();

/* ====================================================
   FORM CONFIRM MODAL
   ==================================================== */
(function initModalForm(){
  const form = document.querySelector("main form");
  const modal = document.getElementById("confirmModal");
  if (!form || !modal) return;

  const mNama  = document.getElementById("modalNama");
  const mEmail = document.getElementById("modalEmail");
  const mPesan = document.getElementById("modalPesan");
  const btnCancel  = document.getElementById("modalCancel");
  const btnConfirm = document.getElementById("modalConfirm");
  const closes = modal.querySelectorAll("[data-close]");

  const open = ()=> { modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; };
  const close= ()=> { modal.setAttribute("aria-hidden","true");  document.body.style.overflow=""; };

  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const nama  = document.getElementById("nama")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const pesan = document.getElementById("pesan")?.value.trim();

    if (!nama || !email || !pesan){
      showToast("Mohon isi semua kolom sebelum mengirim.",2200);
      return;
    }
    mNama.textContent  = nama;
    mEmail.textContent = email;
    mPesan.textContent = pesan;
    open();
  });

  btnCancel?.addEventListener("click",close);
  btnConfirm?.addEventListener("click",()=>{
    showToast("Terima kasih! Pesan kamu sudah terkirim ✅",2000);
    close(); form.reset();
    const cc = document.querySelector(".char-count");
    if (cc) cc.textContent="(0 karakter)";
  });

  closes.forEach(el=> el.addEventListener("click",close));
})();

/* ====================================================
   SWIPER CAROUSEL
   ==================================================== */
(function initSwiper(){
  if (typeof Swiper === "undefined") return;

  try {
    new Swiper(".mySwiper",{
      loop:true,
      slidesPerView:1,
      spaceBetween:18,
      pagination:{ el:".swiper-pagination", clickable:true },
      navigation:{ nextEl:".swiper-button-next", prevEl:".swiper-button-prev" },
      breakpoints:{
        600:{ slidesPerView:2 },
        992:{ slidesPerView:3 }
      }
    });
  }catch(e){
    console.warn("Swiper init failed",e);
  }
})();

/* ====== GALERI FOTO ====== */

const mainPhoto = document.getElementById("mainPhoto");
const thumbs = document.querySelectorAll(".thumb");
const prevBtn = document.querySelector(".gallery-nav.prev");
const nextBtn = document.querySelector(".gallery-nav.next");

let currentIndex = 0;
let autoSlide;

// Update Foto
function updatePhoto(index) {
  thumbs.forEach(t => t.classList.remove("active"));
  const selected = thumbs[index];
  selected.classList.add("active");

  mainPhoto.classList.add("fade-out");

  setTimeout(() => {
    mainPhoto.src = selected.dataset.full;
    mainPhoto.classList.remove("fade-out");
  }, 300);
}

// Auto Slide
function startAutoSlide() {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % thumbs.length;
    updatePhoto(currentIndex);
  }, 3500);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

// Klik Thumbnail
thumbs.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    stopAutoSlide();
    currentIndex = i;
    updatePhoto(i);
    startAutoSlide();
  });
});

// Navigasi
prevBtn.addEventListener("click", () => {
  stopAutoSlide();
  currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
  updatePhoto(currentIndex);
  startAutoSlide();
});

nextBtn.addEventListener("click", () => {
  stopAutoSlide();
  currentIndex = (currentIndex + 1) % thumbs.length;
  updatePhoto(currentIndex);
  startAutoSlide();
});

// Start
startAutoSlide();

// ============ FITUR X – FULL UPGRADE =============

// Fullscreen Elements
const fsView = document.getElementById("fullscreenView");
const fullImg = document.getElementById("fullImg");
const fsClose = document.getElementById("fsClose");
const fsPrev = document.getElementById("fsPrev");
const fsNext = document.getElementById("fsNext");
const fsCounter = document.getElementById("fsCounter");

// Download Button
const downloadBtn = document.getElementById("downloadBtn");

// ⬇ FULLSCREEN
mainPhoto.addEventListener("click", () => {
  fullImg.src = mainPhoto.src;
  fsView.style.display = "flex";
  fsCounter.innerText = `${currentIndex + 1} / ${thumbs.length}`;
});

// Tutup fullscreen
fsClose.onclick = () => fsView.style.display = "none";

// Navigasi fullscreen
fsPrev.onclick = () => {
  currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
  fullImg.src = thumbs[currentIndex].dataset.full;
  fsCounter.innerText = `${currentIndex + 1} / ${thumbs.length}`;
};

fsNext.onclick = () => {
  currentIndex = (currentIndex + 1) % thumbs.length;
  fullImg.src = thumbs[currentIndex].dataset.full;
  fsCounter.innerText = `${currentIndex + 1} / ${thumbs.length}`;
};

// ⬇ DOWNLOAD IMG
downloadBtn.addEventListener("click", () => {
  downloadBtn.href = mainPhoto.src;
});

// ========== SWIPE GESTURE (Mobile) ==========
let startX = 0;

mainPhoto.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

mainPhoto.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 60) nextBtn.click();
  if (endX - startX > 60) prevBtn.click();
});

// STOP auto-slide on hover
mainPhoto.addEventListener("mouseenter", stopAutoSlide);
mainPhoto.addEventListener("mouseleave", startAutoSlide);

