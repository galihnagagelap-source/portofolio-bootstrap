// =========================================================================
// 1. DATA DEFAULT PORTOFOLIO GALIH PRATAMA (ABSEN 28 — TJKT SMKN 1 BLITAR)
// =========================================================================
const STORAGE_KEY = 'galih_portfolio_tjkt_v3';

const DEFAULT_DATA = {
    name: "Galih Pratama",
    absenBadge: "ABSEN 28 • JURUSAN TJKT • SMKN 1 BLITAR",
    absenDetail: "No. Absen 28",
    major: "TJKT (Teknik Jaringan Komputer dan Telekomunikasi)",
    tagline: "Setiap cerita memiliki sudut pandang pembacanya sendiri. Pilih dan buka salah satu jilid di bawah untuk menyingkap catatan perjalanan, kompetensi TJKT, dan karya saya.",
    school: "SMKN 1 Blitar",
    location: "Blitar, Jawa Timur",
    bio: "Halo, saya Galih Pratama (Absen 28), siswa jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT) di SMKN 1 Blitar. Seperti seorang pembaca yang tekun mengamati alur cerita, saya mendalami perancangan infrastruktur jaringan, administrasi sistem, dan pengembangan web modern secara terstruktur.",
    philosophy: "Memahami arsitektur jaringan dan baris kode bukan sekadar teknis, melainkan seni menghubungkan sistem agar berjalan selaras dan andal.",
    interests: [
        "Konfigurasi Jaringan & Routing MikroTik",
        "Administrasi Server Linux & Layanan Jaringan",
        "Instalasi & Troubleshooting Perangkat Keras",
        "Pengembangan Antarmuka Web Minimalis"
    ],
    skills: {
        technical: [
            {
                name: "Konfigurasi Jaringan & MikroTik",
                tier: "Fokus Utama",
                tag: "Routing, VLAN, Firewall & Bandwidth Management"
            },
            {
                name: "Administrasi Server Linux",
                tier: "Praktikum Inti",
                tag: "Debian/Ubuntu Server, DNS, DHCP, Web & SSH Server"
            },
            {
                name: "Instalasi & Troubleshooting LAN/WLAN",
                tier: "Terampil",
                tag: "Crimping UTP, Topologi Jaringan, Subnetting & Pengujian"
            },
            {
                name: "Perakitan & Perawatan Perangkat Keras",
                tier: "Terampil",
                tag: "Perakitan PC, Diagnosa Hardware & Instalasi Sistem Operasi"
            },
            {
                name: "Dasar Pemrograman Web",
                tier: "Eksplorasi Aktif",
                tag: "HTML5, CSS3, Bootstrap 5 & JavaScript Interaktif"
            }
        ],
        soft: [
            {
                title: "Analisis Troubleshooting Sistematis",
                desc: "Mampu melacak sumber gangguan jaringan maupun perangkat keras secara bertahap dari lapisan fisik hingga konfigurasi."
            },
            {
                title: "Kerja Tim & Praktikum Lab",
                desc: "Terbiasa berkolaborasi saat merancang topologi jaringan bersama kelompok di laboratorium TJKT."
            },
            {
                title: "Ketelitian Dokumentasi",
                desc: "Mencatat skema pengalamatan IP, konfigurasi perangkat, dan hasil pengujian dengan rapi."
            }
        ]
    },
    projects: [
        {
            code: "SKENARIO #01",
            title: "Perancangan Topologi VLAN & Routing Antar-Divisi",
            role: "Praktikum Infrastruktur Jaringan TJKT",
            background: "Kebutuhan pemisahan lalu lintas jaringan antar ruang laboratorium dan administrasi agar lebih aman serta terstruktur.",
            result: "Berhasil mengonfigurasi segmentasi VLAN, trunking switch, dan inter-VLAN routing menggunakan router MikroTik serta simulasi Cisco Packet Tracer."
        },
        {
            code: "SKENARIO #02",
            title: "Implementasi Server Lokal & Manajemen Bandwidth",
            role: "Administrator Server & Jaringan",
            background: "Pembagian kecepatan akses internet yang belum merata saat beban penggunaan jaringan meningkat.",
            result: "Membangun server layanan DHCP/DNS lokal berbasis Linux serta menerapkan Simple Queue dan PCQ untuk pemerataan bandwidth klien."
        },
        {
            code: "SKENARIO #03",
            title: "Arsip Pembaca — Portofolio Web Interaktif",
            role: "Perancang UI & Frontend Developer",
            background: "Menciptakan media portofolio digital yang ringkas, tidak menumpuk teks di awal, dan nyaman dibaca di berbagai perangkat.",
            result: "Merancang antarmuka bergaya buku novel interaktif di mana setiap bab keahlian dan karya dapat dibuka satu per satu."
        }
    ],
    contact: {
        email: "galihnagagelap@gmail.com",
        githubLabel: "galihnagagelap-source",
        githubUrl: "https://github.com/galihnagagelap-source",
        instagramLabel: "@leih674",
        instagramUrl: "https://www.instagram.com/leih674?hvrq=eTV2MmZ5M3RlYWtt",
        status: "Terbuka untuk diskusi seputar TJKT, proyek web, maupun kolaborasi belajar."
    }
};

let portfolioData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_DATA);
let currentBookIndex = 0;

// =========================================================================
// 2. NAVIGASI HALAMAN MULAI <-> KOLEKSI BUKU
// =========================================================================
function enterArchive() {
    const startScreen = document.getElementById('start-screen');
    const archiveView = document.getElementById('archive-view');
    startScreen.classList.add('d-none');
    startScreen.classList.remove('d-flex');
    archiveView.classList.remove('d-none');
    archiveView.classList.add('d-flex');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    lucide.createIcons();
}

function backToStartScreen() {
    const startScreen = document.getElementById('start-screen');
    const archiveView = document.getElementById('archive-view');
    archiveView.classList.add('d-none');
    archiveView.classList.remove('d-flex');
    startScreen.classList.remove('d-none');
    startScreen.classList.add('d-flex');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    lucide.createIcons();
}

// =========================================================================
// 3. DEFINISI 4 JILID BUKU (SAMPUL & HALAMAN KIRI-KANAN)
// =========================================================================
function getBooksConfig() {
    return [
        {
            vol: "JILID I",
            num: "01",
            chapter: "Prolog",
            title: "Profil & Identitas",
            teaser: "Mengenal sosok Galih Pratama, Absen 28, Jurusan TJKT SMKN 1 Blitar.",
            icon: "user-check",
            pages: "Hal. 01 — 02 / 08",
            renderSpread: () => `
                <!-- Halaman Kiri -->
                <div class="col-12 col-md-6 book-page-left p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-3" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Lembar Identitas Pembaca ]
                        </div>

                        <div class="d-flex align-items-center gap-3 mb-3">
                            <div class="rounded-4 overflow-hidden flex-shrink-0" style="width: 64px; height: 64px; border: 1px solid var(--accent);">
                                <img src="pp.jpeg" alt="${escapeHTML(portfolioData.name)}" class="w-100 h-100 object-fit-cover"
                                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                <div class="avatar-fallback w-100 h-100 align-items-center justify-content-center font-serif fw-bold fs-5" style="display: none;">GP</div>
                            </div>
                            <div>
                                <h3 class="font-serif fw-bold fs-4 mb-1">${escapeHTML(portfolioData.name)}</h3>
                                <span class="font-mono small accent-text">${escapeHTML(portfolioData.absenDetail)} • ${escapeHTML(portfolioData.school)}</span>
                            </div>
                        </div>

                        <div class="border-top-custom border-bottom-custom py-3 my-3 font-mono" style="font-size: 0.78rem;">
                            <div class="d-flex justify-content-between gap-2 mb-2">
                                <span class="muted-text">Nomor Absen:</span>
                                <span class="fw-semibold accent-text">${escapeHTML(portfolioData.absenDetail)}</span>
                            </div>
                            <div class="d-flex justify-content-between gap-2 mb-2">
                                <span class="muted-text">Sekolah:</span>
                                <span class="text-end fw-medium">${escapeHTML(portfolioData.school)}</span>
                            </div>
                            <div class="d-flex justify-content-between gap-2 mb-2">
                                <span class="muted-text">Jurusan:</span>
                                <span class="text-end fw-medium">${escapeHTML(portfolioData.major)}</span>
                            </div>
                            <div class="d-flex justify-content-between gap-2">
                                <span class="muted-text">Domisili:</span>
                                <span class="text-end">${escapeHTML(portfolioData.location)}</span>
                            </div>
                        </div>

                        <p class="small muted-text mb-0" style="line-height: 1.7;">
                            ${escapeHTML(portfolioData.bio)}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>PROLOG // 01</span>
                        <span>ARSIP #28</span>
                    </div>
                </div>

                <!-- Halaman Kanan -->
                <div class="col-12 col-md-6 book-page-right p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Sudut Pandang & Fokus TJKT ]
                        </div>
                        <h4 class="font-serif fw-semibold fs-5 mb-3">Filosofi Belajar</h4>
                        <blockquote class="philosophy-box p-3 font-serif fst-italic small mb-4" style="line-height: 1.65;">
                            "${escapeHTML(portfolioData.philosophy)}"
                        </blockquote>

                        <h4 class="font-serif fw-semibold fs-5 mb-3">Bidang Minat Utama</h4>
                        <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
                            ${portfolioData.interests.map((item, idx) => `
                                <li class="info-box-card p-2.5 d-flex align-items-center gap-3 small">
                                    <span class="font-mono accent-text fw-semibold">0${idx + 1}.</span>
                                    <span>${escapeHTML(item)}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>PROLOG // 02</span>
                        <span>LANJUT KE JILID II →</span>
                    </div>
                </div>
            `
        },
        {
            vol: "JILID II",
            num: "02",
            chapter: "Atribut",
            title: "Kompetensi Teknis",
            teaser: "Daftar kemampuan teknis jurusan TJKT serta keterampilan pendukung tanpa persentase.",
            icon: "cpu",
            pages: "Hal. 03 — 04 / 08",
            renderSpread: () => `
                <!-- Halaman Kiri: Kompetensi Teknis (Tanpa Persentase) -->
                <div class="col-12 col-md-6 book-page-left p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Jendela Status Atribut TJKT ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-1">Kompetensi Teknis</h3>
                        <p class="small muted-text mb-4">
                            Keahlian jaringan, server, dan perangkat keras yang dipelajari di SMKN 1 Blitar.
                        </p>

                        <div class="d-flex flex-column gap-2.5">
                            ${portfolioData.skills.technical.map(skill => `
                                <div class="info-box p-3">
                                    <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                                        <span class="fw-semibold small">${escapeHTML(skill.name)}</span>
                                        <span class="vol-pill font-mono flex-shrink-0" style="font-size: 0.65rem;">
                                            ${escapeHTML(skill.tier)}
                                        </span>
                                    </div>
                                    <span class="d-block font-mono muted-text" style="font-size: 0.72rem; line-height: 1.5;">
                                        ${escapeHTML(skill.tag)}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>ATRIBUT // 03</span>
                        <span>SKILL AKTIF</span>
                    </div>
                </div>

                <!-- Halaman Kanan: Soft Skill -->
                <div class="col-12 col-md-6 book-page-right p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Karakteristik Pendukung ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-1">Keterampilan Non-Teknis</h3>
                        <p class="small muted-text mb-4">
                            Pendekatan kerja saat menangani praktik laboratorium maupun proyek kolaborasi.
                        </p>

                        <div class="d-flex flex-column gap-3">
                            ${portfolioData.skills.soft.map((item, i) => `
                                <div class="info-box-card p-3">
                                    <div class="d-flex align-items-center gap-2 mb-1">
                                        <span class="font-mono small accent-text fw-semibold">0${i + 1}.</span>
                                        <h4 class="fw-semibold small mb-0">${escapeHTML(item.title)}</h4>
                                    </div>
                                    <p class="muted-text mb-0" style="font-size: 0.8rem; line-height: 1.6;">
                                        ${escapeHTML(item.desc)}
                                    </p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>ATRIBUT // 04</span>
                        <span>LANJUT KE JILID III →</span>
                    </div>
                </div>
            `
        },
        {
            vol: "JILID III",
            num: "03",
            chapter: "Skenario",
            title: "Proyek & Praktikum",
            teaser: "Dokumentasi 3 karya dan praktikum TJKT lengkap dengan latar belakang dan hasil.",
            icon: "layers",
            pages: "Hal. 05 — 06 / 08",
            renderSpread: () => {
                const [p1, p2, p3] = portfolioData.projects;
                return `
                <!-- Halaman Kiri: Skenario #01 & #02 -->
                <div class="col-12 col-md-6 book-page-left p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Arsip Skenario Selesai ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-3">Karya & Praktikum TJKT</h3>

                        <div class="d-flex flex-column gap-3">
                            ${[p1, p2].map(proj => `
                                <div class="info-box p-3">
                                    <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                                        <span class="vol-pill font-mono" style="font-size: 0.65rem;">${escapeHTML(proj.code)}</span>
                                        <span class="font-mono muted-text text-truncate" style="font-size: 0.68rem;">${escapeHTML(proj.role)}</span>
                                    </div>
                                    <h4 class="font-serif fw-semibold fs-6 mt-2 mb-2">${escapeHTML(proj.title)}</h4>
                                    <p class="muted-text mb-1" style="font-size: 0.78rem;">
                                        <strong style="color: var(--text-main);">Latar:</strong> ${escapeHTML(proj.background)}
                                    </p>
                                    <p class="muted-text mb-0" style="font-size: 0.78rem;">
                                        <strong class="accent-text">Hasil:</strong> ${escapeHTML(proj.result)}
                                    </p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>SKENARIO // 05</span>
                        <span>1 — 2 DARI 3</span>
                    </div>
                </div>

                <!-- Halaman Kanan: Skenario #03 -->
                <div class="col-12 col-md-6 book-page-right p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Lanjutan Arsip Karya ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-3">Eksplorasi Web & Sistem</h3>

                        <div class="info-box-card p-3 mb-3">
                            <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                                <span class="vol-pill font-mono" style="font-size: 0.65rem;">${escapeHTML(p3.code)}</span>
                                <span class="font-mono muted-text" style="font-size: 0.68rem;">${escapeHTML(p3.role)}</span>
                            </div>
                            <h4 class="font-serif fw-semibold fs-6 mt-2 mb-2">${escapeHTML(p3.title)}</h4>
                            <p class="muted-text mb-1" style="font-size: 0.78rem;">
                                <strong style="color: var(--text-main);">Latar:</strong> ${escapeHTML(p3.background)}
                            </p>
                            <p class="muted-text mb-0" style="font-size: 0.78rem;">
                                <strong class="accent-text">Hasil:</strong> ${escapeHTML(p3.result)}
                            </p>
                        </div>

                        <div class="p-3 rounded-3" style="border: 1px dashed var(--accent-border); background-color: var(--accent-soft);">
                            <div class="font-mono small accent-text mb-1">Catatan Metodologi:</div>
                            <p class="muted-text mb-0" style="font-size: 0.78rem; line-height: 1.6;">
                                Setiap praktikum jaringan dan pengembangan aplikasi selalu diuji coba secara bertahap untuk memastikan konektivitas stabil serta antarmuka mudah digunakan.
                            </p>
                        </div>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>SKENARIO // 06</span>
                        <span>LANJUT KE JILID IV →</span>
                    </div>
                </div>
            `;}
        },
        {
            vol: "JILID IV",
            num: "04",
            chapter: "Epilog",
            title: "Kontak & Jalin Koneksi",
            teaser: "Terhubung langsung melalui Email, GitHub, dan Instagram resmi Galih Pratama.",
            icon: "send",
            pages: "Hal. 07 — 08 / 08",
            renderSpread: () => `
                <!-- Halaman Kiri: Email, GitHub, Instagram -->
                <div class="col-12 col-md-6 book-page-left p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Saluran Komunikasi ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-2">Jalin Koneksi</h3>
                        <p class="small muted-text mb-4" style="line-height: 1.6;">
                            ${escapeHTML(portfolioData.contact.status)}
                        </p>

                        <div class="d-flex flex-column gap-2.5">
                            <!-- Email -->
                            <div class="info-box p-3 d-flex align-items-center justify-content-between gap-2">
                                <div class="overflow-hidden">
                                    <div class="font-mono muted-text" style="font-size: 0.65rem;">EMAIL</div>
                                    <a href="mailto:${escapeHTML(portfolioData.contact.email)}" class="small fw-medium text-decoration-none text-truncate d-block" style="color: var(--text-main);">
                                        ${escapeHTML(portfolioData.contact.email)}
                                    </a>
                                </div>
                                <button type="button" onclick="copyText('${escapeHTML(portfolioData.contact.email)}', 'Email')" class="btn btn-sm vol-pill font-mono flex-shrink-0">
                                    Salin
                                </button>
                            </div>

                            <!-- GitHub -->
                            <div class="info-box p-3 d-flex align-items-center justify-content-between gap-2">
                                <div class="overflow-hidden">
                                    <div class="font-mono muted-text" style="font-size: 0.65rem;">GITHUB</div>
                                    <a href="${escapeHTML(portfolioData.contact.githubUrl)}" target="_blank" rel="noopener noreferrer" class="small fw-medium text-decoration-none text-truncate d-block" style="color: var(--text-main);">
                                        github.com/${escapeHTML(portfolioData.contact.githubLabel)}
                                    </a>
                                </div>
                                <a href="${escapeHTML(portfolioData.contact.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm vol-pill font-mono d-inline-flex align-items-center gap-1 flex-shrink-0">
                                    <span>Buka</span>
                                    <i data-lucide="external-link" class="icon-xs"></i>
                                </a>
                            </div>

                            <!-- Instagram -->
                            <div class="info-box p-3 d-flex align-items-center justify-content-between gap-2">
                                <div class="overflow-hidden">
                                    <div class="font-mono muted-text" style="font-size: 0.65rem;">INSTAGRAM</div>
                                    <a href="${escapeHTML(portfolioData.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="small fw-medium text-decoration-none text-truncate d-block" style="color: var(--text-main);">
                                        ${escapeHTML(portfolioData.contact.instagramLabel)}
                                    </a>
                                </div>
                                <a href="${escapeHTML(portfolioData.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm vol-pill font-mono d-inline-flex align-items-center gap-1 flex-shrink-0">
                                    <span>Buka</span>
                                    <i data-lucide="external-link" class="icon-xs"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>EPILOG // 07</span>
                        <span>TERHUBUNG</span>
                    </div>
                </div>

                <!-- Halaman Kanan: Form Pesan Singkat -->
                <div class="col-12 col-md-6 book-page-right p-4 p-sm-5 d-flex flex-column justify-content-between">
                    <div>
                        <div class="font-mono text-uppercase accent-text mb-2" style="font-size: 0.7rem; letter-spacing: 0.1em;">
                            [ Tinggalkan Catatan ]
                        </div>
                        <h3 class="font-serif fw-bold fs-4 mb-3">Kirim Pesan Singkat</h3>

                        <form onsubmit="handleContactSubmit(event)" class="d-flex flex-column gap-3">
                            <div>
                                <label for="msg-sender" class="form-label font-mono small muted-text mb-1">Nama Pengirim</label>
                                <input type="text" id="msg-sender" required placeholder="Contoh: Teman Sekelas / Rekan TJKT" class="form-control form-control-sm custom-input">
                            </div>
                            <div>
                                <label for="msg-body" class="form-label font-mono small muted-text mb-1">Isi Pesan</label>
                                <textarea id="msg-body" rows="3" required placeholder="Tulis pesan atau ajakan kolaborasi untuk Galih..." class="form-control form-control-sm custom-input"></textarea>
                            </div>
                            <button type="submit" class="btn btn-accent-custom w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2 fw-medium small">
                                <i data-lucide="send" class="icon-xs"></i>
                                <span>Kirim Catatan ke Galih</span>
                            </button>
                        </form>
                    </div>

                    <div class="mt-4 pt-3 border-top border-dashed-custom d-flex justify-content-between font-mono muted-text" style="font-size: 0.7rem;">
                        <span>EPILOG // 08</span>
                        <span>AKHIR ARSIP</span>
                    </div>
                </div>
            `
        }
    ];
}

// =========================================================================
// 4. RENDER RAK KOLEKSI BUKU & SINKRONISASI IDENTITAS
// =========================================================================
function renderBookshelf() {
    const grid = document.getElementById('bookshelf-grid');
    const books = getBooksConfig();

    grid.innerHTML = books.map((book, index) => `
        <div class="col-12 col-sm-6 col-lg-3 d-flex">
            <button type="button" onclick="openBook(${index})" class="book-cover d-flex flex-column justify-content-between">
                <div>
                    <div class="d-flex align-items-center justify-content-between mb-4">
                        <span class="vol-pill font-mono">${book.vol}</span>
                        <i data-lucide="${book.icon}" class="icon-sm muted-text"></i>
                    </div>

                    <div class="font-mono text-uppercase muted-text mb-1" style="font-size: 0.7rem; letter-spacing: 0.06em;">
                        Bab ${book.num} · ${book.chapter}
                    </div>
                    <h3 class="book-title font-serif fw-bold fs-5 mb-2">
                        ${book.title}
                    </h3>
                    <p class="small muted-text mb-0" style="line-height: 1.6;">
                        ${book.teaser}
                    </p>
                </div>

                <div class="mt-4 pt-3 border-top-custom d-flex align-items-center justify-content-between font-mono accent-text" style="font-size: 0.72rem;">
                    <span>Buka Jilid</span>
                    <i data-lucide="arrow-up-right" class="icon-xs"></i>
                </div>
            </button>
        </div>
    `).join('');

    document.getElementById('cover-name').textContent = portfolioData.name;
    document.getElementById('cover-subtitle').textContent = `${portfolioData.absenDetail} • Jurusan TJKT • ${portfolioData.school}`;
    document.getElementById('nav-name').textContent = portfolioData.name;
    document.getElementById('hero-name').textContent = portfolioData.name;
    document.getElementById('hero-badge').textContent = portfolioData.absenBadge;
    document.getElementById('hero-tagline').textContent = `"${portfolioData.tagline}"`;
    document.getElementById('footer-name').textContent = portfolioData.name;

    lucide.createIcons();
}

// =========================================================================
// 5. MODAL BUKU TERBUKA (BUKA, TUTUP, NAVIGASI ANTAR JILID & KEYBOARD)
// =========================================================================
function openBook(index) {
    const books = getBooksConfig();
    if (index < 0 || index >= books.length) return;

    currentBookIndex = index;
    const book = books[index];

    document.getElementById('modal-vol-tag').textContent = book.vol;
    document.getElementById('modal-header-title').textContent = `${book.chapter} — ${book.title}`;
    document.getElementById('modal-page-indicator').textContent = book.pages;
    document.getElementById('book-spread-content').innerHTML = book.renderSpread();

    document.getElementById('btn-prev-vol').disabled = index === 0;
    document.getElementById('btn-next-vol').disabled = index === books.length - 1;

    renderModalDots(books.length, index);

    const modal = document.getElementById('book-modal');
    modal.classList.remove('d-none');
    modal.classList.add('d-flex');
    document.body.style.overflow = 'hidden';

    lucide.createIcons();
}

function closeBook() {
    const modal = document.getElementById('book-modal');
    modal.classList.add('d-none');
    modal.classList.remove('d-flex');
    document.body.style.overflow = '';
}

function navigateBook(direction) {
    openBook(currentBookIndex + direction);
}

function renderModalDots(total, activeIdx) {
    const dotsContainer = document.getElementById('modal-dots');
    dotsContainer.innerHTML = Array.from({ length: total }, (_, i) => `
        <button type="button" onclick="openBook(${i})" class="vol-dot ${i === activeIdx ? 'active' : ''}" aria-label="Buka Jilid ${i + 1}"></button>
    `).join('');
}

// =========================================================================
// 6. FITUR SUNTING DATA & LOCALSTORAGE
// =========================================================================
function openEditModal() {
    document.getElementById('edit-name').value = portfolioData.name;
    document.getElementById('edit-absen').value = portfolioData.absenBadge;
    document.getElementById('edit-school').value = portfolioData.school;
    document.getElementById('edit-major').value = portfolioData.major;
    document.getElementById('edit-location').value = portfolioData.location;
    document.getElementById('edit-tagline').value = portfolioData.tagline;
    document.getElementById('edit-bio').value = portfolioData.bio;
    document.getElementById('edit-email').value = portfolioData.contact.email;
    document.getElementById('edit-github').value = portfolioData.contact.githubUrl;
    document.getElementById('edit-instagram').value = portfolioData.contact.instagramUrl;

    const modal = document.getElementById('edit-modal');
    modal.classList.remove('d-none');
    modal.classList.add('d-flex');
}

function closeEditModal() {
    const modal = document.getElementById('edit-modal');
    modal.classList.add('d-none');
    modal.classList.remove('d-flex');
}

function savePortfolioData(e) {
    e.preventDefault();
    portfolioData.name = document.getElementById('edit-name').value.trim();
    portfolioData.absenBadge = document.getElementById('edit-absen').value.trim();
    portfolioData.school = document.getElementById('edit-school').value.trim();
    portfolioData.major = document.getElementById('edit-major').value.trim();
    portfolioData.location = document.getElementById('edit-location').value.trim();
    portfolioData.tagline = document.getElementById('edit-tagline').value.trim();
    portfolioData.bio = document.getElementById('edit-bio').value.trim();
    portfolioData.contact.email = document.getElementById('edit-email').value.trim();
    portfolioData.contact.githubUrl = document.getElementById('edit-github').value.trim();
    portfolioData.contact.instagramUrl = document.getElementById('edit-instagram').value.trim();

    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    renderBookshelf();
    closeEditModal();
    showToast('Arsip portofolio berhasil diperbarui.');
}

function resetDefaultData() {
    localStorage.removeItem(STORAGE_KEY);
    portfolioData = structuredClone(DEFAULT_DATA);
    renderBookshelf();
    closeEditModal();
    showToast('Data dikembalikan ke pengaturan awal.');
}

// =========================================================================
// 7. UTILITAS INTERAKTIF (SALIN KONTAK, PESAN, TEMA, TOAST)
// =========================================================================
function copyText(text, label) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`${label} berhasil disalin ke papan klip.`);
        });
    } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(`${label} berhasil disalin ke papan klip.`);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const sender = document.getElementById('msg-sender').value.trim();
    if (!sender) return;
    e.target.reset();
    showToast(`Catatan dari ${sender} telah tercatat untuk Galih.`);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-item pe-auto d-flex align-items-center gap-2 px-3 py-2 shadow font-mono small';
    toast.innerHTML = `
        <span class="pulse-dot"></span>
        <span>${escapeHTML(message)}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', nextTheme);
    localStorage.setItem('galih_theme', nextTheme);
    updateThemeUI(nextTheme === 'dark');
}

function updateThemeUI(isDark) {
    const label = document.getElementById('theme-label');
    const icon = document.getElementById('theme-icon');
    if (isDark) {
        label.textContent = 'Star Stream';
        icon.setAttribute('data-lucide', 'sparkles');
    } else {
        label.textContent = 'Kertas Novel';
        icon.setAttribute('data-lucide', 'book-open');
    }
    lucide.createIcons();
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// =========================================================================
// 8. EFEK KONSTELASI BINTANG MINIMALIS (CANVAS HALUS)
// =========================================================================
function initConstellation() {
    const canvas = document.getElementById('constellation-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];
    const numStars = 42;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createStars() {
        stars = [];
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.4 + 0.4,
                vx: (Math.random() - 0.5) * 0.18,
                vy: (Math.random() - 0.5) * 0.18,
                alpha: Math.random() * 0.6 + 0.2
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const starColor = isDark ? '56, 189, 248' : '2, 132, 199';

        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            s.x += s.vx;
            s.y += s.vy;

            if (s.x < 0) s.x = canvas.width;
            if (s.x > canvas.width) s.x = 0;
            if (s.y < 0) s.y = canvas.height;
            if (s.y > canvas.height) s.y = 0;

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${starColor}, ${s.alpha})`;
            ctx.fill();

            for (let j = i + 1; j < stars.length; j++) {
                const s2 = stars[j];
                const dist = Math.hypot(s.x - s2.x, s.y - s2.y);
                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(s.x, s.y);
                    ctx.lineTo(s2.x, s2.y);
                    ctx.strokeStyle = `rgba(${starColor}, ${(1 - dist / 130) * 0.14})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        resize();
        createStars();
    });

    resize();
    createStars();
    draw();
}

// =========================================================================
// 9. EVENT LISTENER & INISIALISASI SAAT HALAMAN DIMUAT
// =========================================================================
document.addEventListener('keydown', (e) => {
    const bookModal = document.getElementById('book-modal');
    const editModal = document.getElementById('edit-modal');

    if (!bookModal.classList.contains('d-none')) {
        if (e.key === 'Escape') closeBook();
        if (e.key === 'ArrowLeft') navigateBook(-1);
        if (e.key === 'ArrowRight') navigateBook(1);
    } else if (!editModal.classList.contains('d-none')) {
        if (e.key === 'Escape') closeEditModal();
    }
});

document.getElementById('book-modal').addEventListener('click', (e) => {
    if (e.target.id === 'book-modal') closeBook();
});

document.getElementById('edit-modal').addEventListener('click', (e) => {
    if (e.target.id === 'edit-modal') closeEditModal();
});

window.onload = function () {
    const savedTheme = localStorage.getItem('galih_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeUI(savedTheme === 'dark');

    document.getElementById('footer-year').textContent = new Date().getFullYear();
    renderBookshelf();
    initConstellation();
};
