"use strict";

const SKILLS_DATA = [
  {
    title: "Pengembangan Web Frontend",
    description:
      "Membangun halaman web yang terstruktur, responsif, dan mudah diakses di berbagai ukuran layar.",
    items: ["HTML5 Semantik", "CSS3 & Flexbox/Grid", "JavaScript Dasar", "Responsive Design"],
  },
  {
    title: "Sistem Informasi & Basis Data",
    description:
      "Merancang kebutuhan sistem, pemodelan alur data, dan pengelolaan basis data relasional.",
    items: ["Analisis Kebutuhan", "ERD & Flowchart", "MySQL / MariaDB", "UML Dasar"],
  },
  {
    title: "Perangkat & Kolaborasi",
    description:
      "Menggunakan alat pengembangan modern untuk manajemen kode, desain antarmuka, dan deployment.",
    items: ["Git & GitHub", "VS Code", "Figma Dasar", "Vercel Deployment"],
  },
];

const PROJECTS_DATA = [
  {
    id: "portfolio-pribadi",
    title: "Luthfi – Website Portofolio Pribadi",
    category: "web",
    categoryLabel: "Website",
    year: "2026",
    role: "Perancang & Pengembang Frontend",
    summary:
      "Website portofolio pribadi minimalis-modern untuk menampilkan profil akademik, daftar keahlian, karya proyek, dan kontak.",
    highlights: [
      "Struktur navigasi konsisten dengan lima bagian utama sesuai sitemap.",
      "Palet warna biru navy, putih, dan abu-abu muda yang mengutamakan keterbacaan.",
      "Tampilan responsif untuk desktop, tablet, dan ponsel serta formulir kontak interaktif.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "SEO & A11y"],
  },
  {
    id: "sistem-perpustakaan",
    title: "Sistem Informasi Manajemen Perpustakaan",
    category: "sistem",
    categoryLabel: "Sistem Informasi",
    year: "2025",
    role: "Analis Sistem & Perancang Basis Data",
    summary:
      "Rancangan sistem pencatatan peminjaman, pengembalian buku, dan pengelolaan data anggota perpustakaan berbasis web.",
    highlights: [
      "Pemodelan proses bisnis, use case diagram, dan struktur basis data relasional.",
      "Pencarian katalog buku dan pencatatan status peminjaman secara terorganisasi.",
      "Penyusunan laporan ringkas transaksi peminjaman harian dan bulanan.",
    ],
    tech: ["Analisis Sistem", "ERD", "MySQL", "Web UI"],
  },
  {
    id: "kasir-umkm",
    title: "Aplikasi Pencatatan Transaksi UMKM",
    category: "web",
    categoryLabel: "Website",
    year: "2025",
    role: "Pengembang Antarmuka",
    summary:
      "Aplikasi web sederhana untuk membantu pencatatan penjualan harian, daftar produk, dan rekap total transaksi usaha kecil.",
    highlights: [
      "Antarmuka ringkas agar mudah digunakan oleh pemilik usaha tanpa alur rumit.",
      "Perhitungan otomatis total belanja dan ringkasan transaksi.",
      "Tata letak adaptif agar nyaman diakses melalui tablet maupun ponsel.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
  },
];

function createTagElement(text) {
  const span = document.createElement("span");
  span.className = "tag";
  span.textContent = text;
  return span;
}

function renderSkills() {
  const container = document.getElementById("skillsGrid");
  if (!container) return;

  container.innerHTML = "";
  SKILLS_DATA.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const title = document.createElement("h3");
    title.textContent = group.title;

    const desc = document.createElement("p");
    desc.textContent = group.description;

    const tagList = document.createElement("div");
    tagList.className = "tag-list";
    group.items.forEach((item) => tagList.appendChild(createTagElement(item)));

    card.append(title, desc, tagList);
    container.appendChild(card);
  });
}

function renderProjects(filter = "semua", onSelectProject) {
  const container = document.getElementById("projectsGrid");
  if (!container) return;

  const filtered =
    filter === "semua"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  container.innerHTML = "";

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const top = document.createElement("div");

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.categoryLabel;

    const year = document.createElement("span");
    year.className = "project-year";
    year.textContent = project.year;

    meta.append(category, year);

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.className = "project-summary";
    summary.textContent = project.summary;

    const role = document.createElement("p");
    role.className = "project-role";
    role.innerHTML = `<strong>Peran:</strong> ${project.role}`;

    const techList = document.createElement("div");
    techList.className = "tag-list";
    project.tech.forEach((item) => techList.appendChild(createTagElement(item)));

    top.append(meta, title, summary, role, techList);

    const footer = document.createElement("div");
    footer.className = "project-footer";

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "project-detail-btn";
    detailBtn.textContent = "Lihat Detail Proyek";
    detailBtn.addEventListener("click", () => onSelectProject(project, detailBtn));

    footer.appendChild(detailBtn);
    card.append(top, footer);
    container.appendChild(card);
  });
}

function setupProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeTop = document.getElementById("modalClose");
  const closeBottom = document.getElementById("modalCloseBtn");
  const categoryEl = document.getElementById("modalCategory");
  const titleEl = document.getElementById("modalTitle");
  const summaryEl = document.getElementById("modalSummary");
  const roleEl = document.getElementById("modalRole");
  const yearEl = document.getElementById("modalYear");
  const highlightsEl = document.getElementById("modalHighlights");
  const techEl = document.getElementById("modalTech");

  let lastTrigger = null;

  function openModal(project, triggerEl) {
    lastTrigger = triggerEl || null;
    categoryEl.textContent = project.categoryLabel;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;
    roleEl.textContent = project.role;
    yearEl.textContent = project.year;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      highlightsEl.appendChild(li);
    });

    techEl.innerHTML = "";
    project.tech.forEach((item) => techEl.appendChild(createTagElement(item)));

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeTop.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  closeTop?.addEventListener("click", closeModal);
  closeBottom?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  return openModal;
}

function setupFilters(openModal) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const filterValue = button.dataset.filter || "semua";
      renderProjects(filterValue, openModal);
    });
  });
}

function setupMobileNav() {
  const toggleBtn = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  if (!toggleBtn || !nav) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".primary-nav .nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", matches);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  const fields = {
    name: {
      input: document.getElementById("senderName"),
      error: document.getElementById("errorName"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Nama minimal 2 karakter."),
    },
    email: {
      input: document.getElementById("senderEmail"),
      error: document.getElementById("errorEmail"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ""
          : "Masukkan alamat email yang valid.",
    },
    subject: {
      input: document.getElementById("senderSubject"),
      error: document.getElementById("errorSubject"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Subjek minimal 3 karakter."),
    },
    message: {
      input: document.getElementById("senderMessage"),
      error: document.getElementById("errorMessage"),
      validate: (val) => (val.trim().length >= 10 ? "" : "Pesan minimal 10 karakter."),
    },
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      if (error.textContent) {
        error.textContent = validate(input.value);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = true;

    let isValid = true;
    Object.values(fields).forEach(({ input, error, validate }) => {
      const message = validate(input.value);
      error.textContent = message;
      if (message) isValid = false;
    });

    if (!isValid) return;

    const senderName = fields.name.input.value.trim();
    feedback.textContent = `Terima kasih, ${senderName}! Pesan Anda telah tercatat dan siap ditindaklanjuti.`;
    feedback.hidden = false;
    form.reset();
  });
}

function updateCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  const openModal = setupProjectModal();
  renderProjects("semua", openModal);
  setupFilters(openModal);
  setupMobileNav();
  setupScrollSpy();
  setupContactForm();
  updateCurrentYear();
});
