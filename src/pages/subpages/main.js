import './subpages.css';
import { setFooterYear } from '../../shared/footer-year.js';
import { initLightbox } from '../../shared/lightbox.js';

setFooterYear();
initLightbox({ lightboxId: 'lb', triggerSelector: '[data-lightbox-trigger]' });

// 1. Fokus Gerak Page: Interactive 3x4 Theory of Change Matrix Filter
const tocTabs = document.querySelectorAll('[data-toc-filter]');
const tocRows = document.querySelectorAll('[data-toc-row]');
const pillarCells = document.querySelectorAll('[data-pillar-card]');

if (tocTabs.length > 0) {
  tocTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.tocFilter;
      tocTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));

      tocRows.forEach((row) => {
        const match = filter === 'all' || row.dataset.tocRow === filter;
        row.classList.toggle('is-highlighted', filter !== 'all' && match);
        row.classList.toggle('is-dimmed', filter !== 'all' && !match);
      });

      pillarCells.forEach((cell) => {
        const match = filter === 'all' || cell.dataset.pillarCard === filter;
        cell.style.opacity = match ? '1' : '0.42';
      });
    });
  });
}

// 2. Video & Visual Field Essay Page: Interactive Chapter Filter & Stage Selector
const chapterTabs = document.querySelectorAll('[data-chapter-tab]');
const essayItems = document.querySelectorAll('[data-chapter-item]');

if (chapterTabs.length > 0) {
  chapterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.chapterTab;
      chapterTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));

      essayItems.forEach((item) => {
        const show = target === 'all' || item.dataset.chapterItem === target;
        item.hidden = !show;
      });
    });
  });
}

const reelTabs = document.querySelectorAll('[data-reel-select]');
const stageImg = document.getElementById('stage-preview-img');
const stageMeta = document.getElementById('stage-preview-meta');
const stageTitle = document.getElementById('stage-preview-title');
const stageDesc = document.getElementById('stage-preview-desc');
const stageStatus = document.getElementById('stage-preview-status');

const reelData = {
  reel1: {
    img: './src/assets/images/kegiatan/kegiatan-11.jpg',
    alt: '40 peserta dan kolaborator Project SAJAN bersama sarana kentongan peringatan dini di Pante Lhong',
    meta: 'Dokumenter Utama · Gampong Pante Lhong, DAS Peusangan · 14 sampai 16 November 2026',
    title: 'Tiga Hari Memetakan Keselamatan dan Menghidupkan Peringatan Dini di Pante Lhong',
    desc: 'Rekaman perjalanan utuh 40 peserta inti (28 pemuda dan 12 warga dewasa) dalam menjalankan Participatory Rural Appraisal (PRA), memetakan titik rawan banjir DAS Peusangan, merumuskan Rencana Tindak Lanjut (RTL) bersama perangkat gampong, hingga penyerahan sarana peringatan dini kentongan.',
    status: 'Tahap Pascaproduksi: Penyuntingan akhir gambar dan penyelarasan narasi lapangan bersama warga.',
  },
  reel2: {
    img: './src/assets/images/kegiatan/kegiatan-8.jpg',
    alt: 'Pemuda dan mahasiswa melakukan transect walk mencocokkan peta risiko banjir di lapangan',
    meta: 'Modul Metodologi Lapangan · Participatory Rural Appraisal (PRA) · 15 November 2026',
    title: 'Belajar dari Lingkungan Sendiri: Praktik Social Mapping dan Transect Walk Pemuda',
    desc: 'Dokumentasi edukatif tentang cara pemuda gampong dan mahasiswa Universitas Almuslim menyusuri lorong serta tebing sungai Peusangan untuk mencocokkan draf peta kertas dengan kontur genangan, jalur evakuasi, dan sebaran rumah tangga rentan.',
    status: 'Tahap Pascaproduksi: Penyusunan grafis lapisan peta risiko spasial dan takarir edukasi.',
  },
  reel3: {
    img: './src/assets/images/kegiatan/kegiatan-5.jpg',
    alt: 'Suasana Focus Group Discussion bersama warga dewasa dan perangkat Gampong Pante Lhong',
    meta: 'Arsip Suara Komunitas · Focus Group Discussion (FGD) · 15 sampai 16 November 2026',
    title: 'Ingatan Kolektif dan Kearifan Warga Menghadapi Banjir Besar DAS Peusangan',
    desc: 'Rangkuman percakapan terarah bersama warga dewasa, tokoh perempuan, dan perangkat Gampong Pante Lhong mengenai pengalaman bertahan saat banjir besar November 2025 serta kesepakatan jalur informasi darurat berbasis kentongan.',
    status: 'Tahap Pascaproduksi: Penjernihan audio wawancara lapangan dan penulisan teks terjemahan bahasa Indonesia.',
  },
};

if (reelTabs.length > 0) {
  reelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.reelSelect;
      const d = reelData[key];
      if (!d) return;

      reelTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
      if (stageImg) {
        stageImg.src = d.img;
        stageImg.alt = d.alt;
      }
      if (stageMeta) stageMeta.textContent = d.meta;
      if (stageTitle) stageTitle.textContent = d.title;
      if (stageDesc) stageDesc.textContent = d.desc;
      if (stageStatus) stageStatus.textContent = d.status;
    });
  });
}

// 3. Kolaborasi Page: Interactive Partnership Pathway Selector
const trackTabs = document.querySelectorAll('[data-track-tab]');
const trackTitle = document.getElementById('track-title');
const trackAudience = document.getElementById('track-audience');
const trackDesc = document.getElementById('track-desc');
const trackList = document.getElementById('track-deliverables');
const trackCta = document.getElementById('track-cta');

const trackData = {
  grant: {
    title: 'Hibah Program dan Kemitraan Pembangunan Berbasis Bukti',
    audience: 'Mitra Sasaran: Lembaga Donor Bilateral/Multilateral, Filantropi, Inkubator Nasional (seperti PAKAT Initiative dan IYES), serta Program CSR',
    desc: 'SAJAN memiliki kesiapan tata kelola hukum (Akta Notaris Nomor 03 Tahun 2026) dan rekam jejak teruji dalam mengeksekusi pendanaan program secara akuntabel dengan instrumen Monitoring and Evaluation (M&E) berbasis pre-test dan post-test.',
    deliverables: [
      'Implementasi penuh program pemberdayaan berbasis Participatory Rural Appraisal (PRA) di tingkat gampong.',
      'Laporan evaluasi dampak kuantitatif (pre-test dan post-test) serta pertanggungjawaban keuangan yang tertib.',
      'Produk pengetahuan konkret berupa peta risiko spasial, peta sosial kelompok rentan, dan dokumen Rencana Tindak Lanjut (RTL) gampong.',
      'Pelibatan ekosistem 13 mitra lintas sektor mencakup pemerintah gampong, komunitas lokal, dan akademisi kampus.',
    ],
    ctaText: 'Ajukan Diskusi Hibah Program via Email',
    ctaHref: 'mailto:sajaaan.official@gmail.com?subject=Kemitraan%20Hibah%20Program%20dan%20Pembangunan%20-%20SAJAN',
  },
  research: {
    title: 'Konsorsium Riset Partisipatif dan Publikasi Pengetahuan Lokal',
    audience: 'Mitra Sasaran: Fakultas dan Program Studi Perguruan Tinggi, Lembaga Riset, Think Tank, dan Jaringan Peneliti',
    desc: 'Menjembatani metodologi ilmiah kampus dengan pengetahuan empiris masyarakat akar rumput di Kabupaten Bireuen dan Daerah Aliran Sungai (DAS) Peusangan agar riset melahirkan kebijakan gampong yang aplikatif.',
    deliverables: [
      'Fasilitasi pengumpulan data primer lapangan melalui social mapping, risk mapping, transect walk, dan Focus Group Discussion (FGD).',
      'Penyusunan baseline data komunitas terkait isu GEDSI, ketangguhan bencana lingkungan, dan kohesi sosial pemuda.',
      'Publikasi bersama laporan lapangan, monograf desa, dan kertas kebijakan (policy brief) berbasis temuan warga.',
      'Kolaborasi lintas disiplin bersama akademisi dan mahasiswa seperti kemitraan dengan Universitas Almuslim.',
    ],
    ctaText: 'Jajaki Konsorsium Riset Bersama SAJAN',
    ctaHref: 'mailto:sajaaan.official@gmail.com?subject=Konsorsium%20Riset%20dan%20Publikasi%20-%20SAJAN',
  },
  campaign: {
    title: 'Kampanye Akar Rumput, Advokasi Komunitas, dan Penguatan Kapasitas',
    audience: 'Mitra Sasaran: Organisasi Masyarakat Sipil (CSO), Koalisi Pemuda, Pemerintah Gampong, dan Komunitas Daerah',
    desc: 'Menggerakkan kesadaran kolektif generasi muda Aceh melalui pelatihan kepemimpinan inklusif, kampanye kesiapsiagaan bencana, serta advokasi ruang aman bagi perempuan muda dan kelompok rentan.',
    deliverables: [
      'Pelatihan kapasitas pemuda gampong dengan kurikulum terstruktur dan pengukuran peningkatan pemahaman peserta.',
      'Pendampingan musyawarah gampong untuk merumuskan sistem peringatan dini lokal dan jalur evakuasi inklusif.',
      'Kampanye edukasi publik kreatif bersama jejaring kepemudaan daerah, Duta Baca, dan Duta Wisata Kabupaten Bireuen.',
      'Pengarusutamaan perspektif GEDSI dan kepemimpinan perempuan muda bersama jaringan komunitas lokal.',
    ],
    ctaText: 'Rancang Kampanye dan Edukasi Komunitas',
    ctaHref: 'mailto:sajaaan.official@gmail.com?subject=Kolaborasi%20Kampanye%20dan%20Edukasi%20Komunitas%20-%20SAJAN',
  },
};

if (trackTabs.length > 0) {
  trackTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.trackTab;
      const d = trackData[key];
      if (!d) return;

      trackTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
      if (trackTitle) trackTitle.textContent = d.title;
      if (trackAudience) trackAudience.textContent = d.audience;
      if (trackDesc) trackDesc.textContent = d.desc;
      if (trackList) {
        trackList.innerHTML = '';
        d.deliverables.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          trackList.appendChild(li);
        });
      }
      if (trackCta) {
        trackCta.textContent = d.ctaText;
        trackCta.setAttribute('href', d.ctaHref);
      }
    });
  });
}
