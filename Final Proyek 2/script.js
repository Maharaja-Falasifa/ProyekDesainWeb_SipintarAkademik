/* ==========================================================
   DATA
   ========================================================== */
const programs = [
  { name: "Magang",                         icon: "bi-briefcase-fill",    color: "#2f6fd6" },
  { name: "Studi Independen",               icon: "bi-lightbulb-fill",    color: "#e0853a" },
  { name: "Pertukaran Mahasiswa Merdeka",   icon: "bi-globe-americas",    color: "#7a4fd1" },
  { name: "Kampus Mengajar",                icon: "bi-easel-fill",        color: "#27a16b" },
  { name: "International Student Mobility", icon: "bi-airplane-fill",     color: "#d6457a" },
  { name: "Membangun Desa (KKN Tematik)",   icon: "bi-tree-fill",         color: "#3c9d5d" },
  { name: "Proyek Kemanusiaan",             icon: "bi-heart-fill",        color: "#d9534f" },
  { name: "Riset atau Penelitian",          icon: "bi-search-heart-fill", color: "#2a9fb8" }
];

const systems = [
  { name: "SPAM 3",   desc: "Learning Management System 2023",       icon: "bi-clipboard-check",  color: "#4a5bd4" },
  { name: "SPAM 2",   desc: "Learning Management System 2022",       icon: "bi-journal-bookmark", color: "#27a16b" },
  { name: "OC",        desc: "Open Course LMS",                       icon: "bi-play-circle",      color: "#dc3545" },
  { name: "OCW",       desc: "Open CourseWare",                       icon: "bi-book",             color: "#2a9fb8" },
  { name: "SIKAP",     desc: "Student Activity & Diploma Supplement", icon: "bi-award",            color: "#8e44ad" },
  { name: "SEI",   desc: "System Ekonomy Information",    icon: "bi-people",           color: "#17a2b8" },
  { name: "LSP",       desc: "Certification System",                  icon: "bi-patch-check",      color: "#20a374" },
  { name: "E-LIBRARY", desc: "UPGRIS Digital Library",                icon: "bi-book-half",        color: "#4a6fd4" }
];

// Data jadwal kuliah (sesuai screenshot, bisa diubah)
const courses = [
  { name: "Teknologi Animasi",    cls: "R3A", sks: 3, room: "GU 401", time: "07:30", today: true,
    mku: false, spam: "SPAM FIT", missing: null },
  { name: "Sistem Basis Data",    cls: "R3A", sks: 3, room: "GU 301", time: "10:00", today: true,
    mku: false, spam: "SPAM FIT", missing: "1 assignment(s)/quiz(zes) not submitted", due: "Besok" },
  { name: "Desain Web",           cls: "R3A", sks: 3, room: "GU 301", time: "13:00", today: true,
    mku: false, spam: "SPAM FIT", missing: "1 assignment(s)/quiz(zes) not submitted", due: "12 hari lagi" },
  { name: "Pendidikan Pancasila", cls: "R3B", sks: 2, room: "GD 412", time: "16:20", today: true,
    mku: true,  spam: "SPAM 2 (MKU)", missing: null },
  { name: "Mobile Programming",   cls: "R3E", sks: 3, room: "GU 401", time: "10:00", today: false,
    mku: false, spam: "SPAM FIT", missing: null, day: "Senin" }
];

/* ==========================================================
   TERJEMAHAN HALAMAN LOGIN (ID / EN)
   ========================================================== */
const i18n = {
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_news: "News",
    nav_academic: "Academic Parent",
    nav_inbound: "Inbound",
    nav_help: "Help",
    signin_btn: "Sign in",
    badge: "INSTITUTIONAL ACCREDITATION",
    hero_title: 'An <span>Excellent</span> University with Internationally Accredited Programs',
    hero_lead: 'UNHAR is "Just Jist" (Terbaik) from Indonesia, and study programs are internationally accredited by Kairoz and Kyoto.',
    accred1_title: "Excellent",
    accred1_sub: "Institutional · Kairoz",
    accred2_title: "International",
    accred2_sub: "Programs · Kyoto",
    sso_title: "Single Sign-On",
    sso_sub: "Sign in with your SIPINTAR account",
    label_user: "Username",
    label_pass: "Password",
    ph_user: "Username / Student ID / Email",
    ph_pass: "Password",
    invalid_user: "Username is required.",
    invalid_pass: "Password is required.",
    keep_signed: "Keep me signed in",
    forgot: "Forgot password?",
    login_btn: "Sign in",
    encrypted: "Encrypted connection. Never share your password with anyone.",
    help_title: "Login Help",
    help_body: "Please contact IT Halilintar University if you have login problems or forget your SIPINTAR account password.",
    help_ok: "Understood"
  },
  id: {
    nav_home: "Beranda",
    nav_services: "Layanan",
    nav_news: "Berita",
    nav_academic: "Orang Tua Akademik",
    nav_inbound: "Inbound",
    nav_help: "Bantuan",
    signin_btn: "Masuk",
    badge: "AKREDITASI INSTITUSI",
    hero_title: 'Universitas <span>Unggul</span> dengan Program Studi Terakreditasi Internasional',
    hero_lead: 'UNHAR adalah "Just Jist" (Terbaik) dari Indonesia, dan program studi kami terakreditasi internasional oleh Kairoz dan Kyoto.',
    accred1_title: "Unggul",
    accred1_sub: "Institusi · Kairoz",
    accred2_title: "Internasional",
    accred2_sub: "Program · Kyoto",
    sso_title: "Single Sign-On",
    sso_sub: "Masuk dengan akun SIPINTAR Anda",
    label_user: "Nama Pengguna",
    label_pass: "Kata Sandi",
    ph_user: "Nama Pengguna / NIM / Email",
    ph_pass: "Kata Sandi",
    invalid_user: "Nama pengguna wajib diisi.",
    invalid_pass: "Kata sandi wajib diisi.",
    keep_signed: "Ingat saya",
    forgot: "Lupa kata sandi?",
    login_btn: "Masuk",
    encrypted: "Koneksi terenkripsi. Jangan pernah membagikan kata sandi Anda kepada siapa pun.",
    help_title: "Bantuan Login",
    help_body: "Silakan hubungi IT Universitas Halilintar jika mengalami kendala login atau lupa kata sandi akun SIPINTAR Anda.",
    help_ok: "Mengerti"
  }
};

function setLanguage(lang) {
  const dict = i18n[lang];
  if (!dict) return;

  document.documentElement.lang = lang;

  // Teks biasa dan teks yang mengandung <span>
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // Placeholder input
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  // Status tombol ID / EN
  document.getElementById("langID").className =
    "btn " + (lang === "id" ? "btn-gold" : "btn-outline-light");
  document.getElementById("langEN").className =
    "btn " + (lang === "en" ? "btn-gold" : "btn-outline-light");
}

/* ==========================================================
   HELPER: TOAST (pop-up kecil)
   ========================================================== */
function showToast(message, type = "primary") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = `toast align-items-center text-bg-${type} border-0`;
  el.setAttribute("role", "alert");
  el.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  container.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: 2800 });
  toast.show();
  el.addEventListener("hidden.bs.toast", () => el.remove());
}

/* ==========================================================
   POP-UP SELAMAT DATANG (tengah layar, dibuat lewat JS)
   ========================================================== */
const welcomeStyles = `
.welcome-content {
  border: 0; border-radius: 18px; border-top: 4px solid #e0b04a;
  box-shadow: 0 25px 60px rgba(11, 29, 74, .35); overflow: hidden;
}
.modal.show .welcome-content { animation: welcomePop .6s cubic-bezier(.34, 1.56, .64, 1); }
@keyframes welcomePop {
  0%   { opacity: 0; transform: scale(.6) translateY(40px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
.welcome-icon {
  width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center;
  font-size: 2.4rem; color: #e0b04a; background: #0b1d4a; margin: 0 auto 1.5rem;
  animation: iconBounce 1.4s ease-in-out .3s 2, iconGlow 2s ease-in-out infinite;
}
@keyframes iconBounce {
  0%, 100% { transform: translateY(0) rotate(0); }
  30%      { transform: translateY(-10px) rotate(-8deg); }
  60%      { transform: translateY(0) rotate(6deg); }
}
@keyframes iconGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(224, 176, 74, .6); }
  50%      { box-shadow: 0 0 0 14px rgba(224, 176, 74, 0); }
}
.welcome-brand {
  background: linear-gradient(90deg, #b07d12, #e0b04a, #fff1b8, #e0b04a, #b07d12);
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: welcomeShine 2.5s linear infinite;
}
@keyframes welcomeShine {
  from { background-position: 0% 50%; }
  to   { background-position: 100% 50%; }
}
@media (prefers-reduced-motion: reduce) {
  .welcome-content, .welcome-icon, .welcome-brand { animation: none !important; }
}
`;

function showWelcomeModal() {
  // Pasang CSS sekali saja
  if (!document.getElementById("welcomeStyle")) {
    const style = document.createElement("style");
    style.id = "welcomeStyle";
    style.textContent = welcomeStyles;
    document.head.appendChild(style);
  }

  // Buat elemen modal (modal-dialog-centered = posisi tengah layar)
  const modal = document.createElement("div");
  modal.className = "modal fade";
  modal.tabIndex = -1;
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content welcome-content text-center">
        <div class="modal-body p-5">
          <div class="welcome-icon">
            <i class="bi bi-mortarboard-fill"></i>
          </div>
          <h3 class="fw-bold text-navy mb-2">
            Selamat Datang di <span class="welcome-brand">SIPINTAR</span>
          </h3>
          <p class="text-secondary mb-4">Universitas Pendidikan Halilintar</p>
          <button type="button" class="btn btn-navy px-4 py-2 fw-semibold" data-bs-dismiss="modal">
            Mulai <i class="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const instance = new bootstrap.Modal(modal, { backdrop: "static", keyboard: false });
  modal.addEventListener("hidden.bs.modal", () => {
    instance.dispose();
    modal.remove();
  });
  instance.show();
}

/* ==========================================================
   RENDER: KARTU PROGRAM MERDEKA BELAJAR
   ========================================================== */
function renderPrograms() {
  const grid = document.getElementById("programGrid");
  grid.innerHTML = programs.map(p => `
    <div class="col-12 col-sm-6 col-xl-3">
      <div class="card program-card">
        <div class="program-banner" style="background:${p.color}">
          <i class="bi ${p.icon}"></i>
        </div>
        <div class="card-body text-center d-flex flex-column">
          <h6 class="program-title mb-3">${p.name}</h6>
          <button class="btn btn-primary mt-auto w-100"
                  onclick="showToast('Membuka daftar kegiatan ${p.name}', 'primary')">
            Lihat Daftar Kegiatan
          </button>
        </div>
      </div>
    </div>`).join("");
}

/* ==========================================================
   RENDER: KARTU SINGLE SIGN ON
   ========================================================== */
function renderSystems(filter = "") {
  const grid = document.getElementById("systemGrid");
  const keyword = filter.toLowerCase();
  const list = systems.filter(s =>
    s.name.toLowerCase().includes(keyword) || s.desc.toLowerCase().includes(keyword));

  document.getElementById("systemCount").textContent = list.length;

  grid.innerHTML = list.map(s => `
    <div class="col-12 col-md-6 col-xl-3">
      <div class="sso-card p-3 d-flex align-items-center gap-3 h-100"
           onclick="showToast('Membuka ${s.name}...', 'info')">
        <div class="sso-icon-box" style="background:${s.color}">
          <i class="bi ${s.icon}"></i>
        </div>
        <div class="flex-grow-1">
          <div class="fw-bold">${s.name}</div>
          <small class="text-secondary">${s.desc}</small>
        </div>
        <i class="bi bi-box-arrow-up-right text-secondary"></i>
      </div>
    </div>`).join("");
}

/* ==========================================================
   POP-UP: JADWAL KULIAH & AKSES SPAM
   ========================================================== */
function renderCourses() {
  const list = document.getElementById("courseList");
  list.innerHTML = courses.map((c, i) => {
    const classes = ["course-item", "p-3", c.today ? "today" : "", c.missing ? "missing" : ""].join(" ");
    const badgeToday = c.today
      ? `<span class="badge bg-warning text-dark me-2"><i class="bi bi-calendar-check"></i> TODAY</span>` : "";
    const badgeMku = c.mku
      ? `<span class="badge bg-purple me-1" style="background:#7c4dbd">MKU</span>` : "";
    const timeLabel = c.today
      ? `Kamis, ${c.time} WIB · Room ${c.room}`
      : `${c.day}, ${c.time} WIB · Room ${c.room}`;
    const missingBox = c.missing
      ? `<div class="alert alert-warning py-2 px-3 mt-3 mb-0 d-flex justify-content-between align-items-center small">
           <span><i class="bi bi-list-check me-1"></i>${c.missing}</span>
           <span class="badge bg-warning text-dark">${c.due}</span>
         </div>` : "";

    return `
      <div class="${classes}">
        <div class="d-flex flex-wrap gap-3">
          <div class="course-no">${i + 1}</div>
          <div class="flex-grow-1">
            <div class="mb-1">${badgeToday}</div>
            <div class="fw-bold">${c.name}</div>
            <div class="mt-1 d-flex flex-wrap gap-1 align-items-center small">
              ${badgeMku}
              <span class="badge bg-light text-dark border">Class ${c.cls}</span>
              <span class="badge bg-light text-dark border">${c.sks} SKS</span>
              <span class="text-secondary">Informatika</span>
            </div>
          </div>
          <div class="text-end" style="min-width:200px">
            <div class="${c.today ? "text-warning fw-semibold" : "text-secondary"} small mb-2">
              <i class="bi bi-clock"></i> ${timeLabel}
            </div>
            <button class="btn btn-sm ${c.mku ? "btn-secondary" : "btn-dark"} w-100 btn-spam-open"
                    data-course-index="${i}">
              ${c.spam} <i class="bi bi-box-arrow-up-right ms-1"></i>
            </button>
          </div>
        </div>
        ${missingBox}
      </div>`;
  }).join("");
}

function openSchedule() {
  renderCourses();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("scheduleModal")).show();
}

/* ==========================================================
   LOGIN
   ========================================================== */
function setupLogin() {
  const form = document.getElementById("loginForm");
  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const btn = document.getElementById("loginBtn");

  // Tampilkan / sembunyikan password
  document.getElementById("togglePassword").addEventListener("click", () => {
    const isHidden = password.type === "password";
    password.type = isHidden ? "text" : "password";
    document.getElementById("eyeIcon").className = isHidden ? "bi bi-eye-slash" : "bi bi-eye";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validasi sederhana
    username.classList.toggle("is-invalid", username.value.trim() === "");
    password.classList.toggle("is-invalid", password.value.trim() === "");
    if (username.value.trim() === "" || password.value.trim() === "") return;

    // Efek loading
    btn.disabled = true;
    document.getElementById("loginText").classList.add("d-none");
    document.getElementById("loginSpinner").classList.remove("d-none");

    setTimeout(() => {
      btn.disabled = false;
      document.getElementById("loginText").classList.remove("d-none");
      document.getElementById("loginSpinner").classList.add("d-none");
      showDashboard();
      showWelcomeModal();   // pop-up "Selamat Datang" di tengah layar
    }, 900);
  });

  [username, password].forEach(input =>
    input.addEventListener("input", () => input.classList.remove("is-invalid")));
}

function showDashboard() {
  try { sessionStorage.setItem("sipintar_login", "1"); } catch (_) {}
  document.getElementById("loginView").classList.add("d-none");
  document.getElementById("dashboardView").classList.remove("d-none");
  window.scrollTo(0, 0);
}

function showLogin() {
  try { sessionStorage.removeItem("sipintar_login"); } catch (_) {}
  document.getElementById("dashboardView").classList.add("d-none");
  document.getElementById("loginView").classList.remove("d-none");
  document.getElementById("loginForm").reset();
}

/* ==========================================================
   INISIALISASI
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderPrograms();
  renderSystems();
  setupLogin();

  // Sudah login dari halaman lain (misalnya krs.html): langsung ke dashboard
  try {
    if (sessionStorage.getItem("sipintar_login") === "1") showDashboard();
  } catch (_) {}

  // Pengaturan bahasa
  document.getElementById("langID").addEventListener("click", () => setLanguage("id"));
  document.getElementById("langEN").addEventListener("click", () => setLanguage("en"));
  setLanguage("en");

  // Pencarian sistem
  document.getElementById("systemSearch").addEventListener("input", e =>
    renderSystems(e.target.value));

  // Tombol buka jadwal (pop-up)
  document.getElementById("openScheduleBtn").addEventListener("click", openSchedule);

  // Toggle sidebar di layar kecil
  document.getElementById("sidebarToggle").addEventListener("click", () =>
    document.getElementById("sidebar").classList.toggle("show"));

  // Logout dengan konfirmasi pop-up
  document.getElementById("logoutLink").addEventListener("click", e => {
    e.preventDefault();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("logoutModal")).show();
  });
  document.getElementById("confirmLogout").addEventListener("click", () => {
    bootstrap.Modal.getInstance(document.getElementById("logoutModal")).hide();
    showLogin();
    showToast("Anda telah logout.", "secondary");
  });

  // Menu yang hanya menampilkan toast
  document.querySelectorAll('[data-bs-toggle="toast"]').forEach(link =>
    link.addEventListener("click", e => {
      e.preventDefault();
      showToast(link.dataset.toastMsg || "Menu dibuka", "primary");
    }));
});

/* ==========================================================
   LAYER KEDUA: KONFIRMASI AKSES SPAM
   ========================================================== */
// URL tujuan tombol "Lanjut ke SPAM" per sistem
const SPAM_URLS = {
  "SPAM FIT":     "spamfit.html",
  "SPAM 2 (MKU)": "https://spam2.example.ac.id"   // GANTI dengan URL SPAM 2 yang benar
};

function openSpamLayer(index) {
  const c = courses[index];
  if (!c) return;
  document.getElementById("spamTitle").textContent = `Akses ${c.spam}`;
  document.getElementById("spamCourse").textContent =
    `Anda akan membuka ${c.spam} untuk mata kuliah "${c.name}".`;
  document.getElementById("spamGo").href = SPAM_URLS[c.spam] || "#";
  const layer = document.getElementById("spamLayer");
  layer.classList.add("show");
  layer.setAttribute("aria-hidden", "false");
}

function closeSpamLayer() {
  const layer = document.getElementById("spamLayer");
  layer.classList.remove("show");
  layer.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  // Klik tombol SPAM di dalam pop-up jadwal
  document.getElementById("courseList").addEventListener("click", e => {
    const btn = e.target.closest(".btn-spam-open");
    if (btn) openSpamLayer(Number(btn.dataset.courseIndex));
  });

  const layer = document.getElementById("spamLayer");

  // Tutup dengan tombol Batal atau klik area gelap di luar kotak
  layer.addEventListener("click", e => {
    if (e.target === layer || e.target.closest("[data-close]")) closeSpamLayer();
  });

  // Setelah "Lanjut ke SPAM" diklik, layer ditutup
  document.getElementById("spamGo").addEventListener("click", () =>
    setTimeout(closeSpamLayer, 0));

  // Fokus tidak dipaksa kembali ke modal jadwal oleh Bootstrap
  layer.addEventListener("focusin", e => e.stopPropagation());

  // Esc hanya menutup layer ini, modal jadwal tetap terbuka
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && layer.classList.contains("show")) {
      e.stopPropagation();
      closeSpamLayer();
    }
  }, true);
});