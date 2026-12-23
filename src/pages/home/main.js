import './home.css';
import { setFooterYear } from '../../shared/footer-year.js';

import imgGedsi from '../../assets/images/gedsi/gedsi-zoom-1.png';
import imgEco from '../../assets/images/pidie-jaya/pijay-01.jpg';
import imgPeace from '../../assets/images/kegiatan/kegiatan-5.jpg';
import imgResearch from '../../assets/images/kegiatan/kegiatan-8.jpg';
import imgAdvocacy from '../../assets/images/advokasi/grow-to-greatness.png';

setFooterYear();

// 1. Sync right-side snap indicator dots with currently visible section
const sections = document.querySelectorAll('.snap-section[id]');
const dots = document.querySelectorAll('[data-snap-dot]');

if (sections.length > 0 && dots.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          dots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.snapDot === id);
          });
        }
      });
    },
    { threshold: 0.55 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

// 2. Dynamic Split-Screen Preview Stage for Section 2 (Fokus Gerak SAJAN)
const fgData = {
  gedsi: {
    img: imgGedsi,
    imgPos: 'center top',
    alt: 'Sesi daring Mentoring Growth to Girls Batch 2 bersama Inong Muda Indonesia dan Qurratul Aina (SAJAN)',
    kicker: 'Agenda Strategis 01 · Gender Equality, Disability, and Social Inclusion',
    title: 'GEDSI: Mewujudkan Ruang yang Setara dan Inklusif',
    desc: 'Mendorong terwujudnya tatanan sosial yang setara, inklusif, dan bebas dari diskriminasi melalui penguatan partisipasi perempuan, penyandang disabilitas, serta kelompok rentan dalam mengakses hak dan kesempatan.',
    ctaText: 'Pelajari lebih lanjut',
    ctaHref: 'agenda-gedsi.html',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3"></circle><circle cx="17" cy="8.5" r="2.5"></circle><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"></path><path d="M14.5 19.5a4 4 0 0 1 6.5-3.1"></path></svg>',
  },
  eco: {
    img: imgEco,
    imgPos: 'center 35%',
    alt: 'Tim relawan SAJAN di lokasi terdampak banjir Kabupaten Pidie Jaya untuk aksi kemanusiaan dan ketangguhan bencana',
    kicker: 'Agenda Strategis 02 · Environmental & Disaster Resilience',
    title: 'Lingkungan & Kebencanaan: Ketangguhan Berbasis Komunitas',
    desc: 'Memperkuat ketahanan ekologis dan kapasitas masyarakat menghadapi risiko bencana melalui pengelolaan lingkungan berkelanjutan, pemetaan risiko banjir DAS Peusangan, serta sistem peringatan dini lokal.',
    ctaText: 'Pelajari lebih lanjut',
    ctaHref: 'agenda-lingkungan.html',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13C4 7 10 3 20 4c0 10-4 16-9 16Z"></path><path d="M9 15c1.5-2 4-4.5 7-6.5"></path></svg>',
  },
  peace: {
    img: imgPeace,
    imgPos: 'center center',
    alt: 'Forum Focus Group Discussion lintas generasi merawat kohesi sosial di gampong',
    kicker: 'Agenda Strategis 03 · Peace, Security & Youth Participation',
    title: 'Kedamaian & Keamanan: Pemuda sebagai Penggerak Perdamaian',
    desc: 'Mendorong peran strategis generasi muda Aceh dalam membangun perdamaian, memperkuat kohesi sosial lintas komunitas, serta mengembangkan partisipasi bermakna dalam pencegahan konflik berkelanjutan.',
    ctaText: 'Pelajari lebih lanjut',
    ctaHref: 'agenda-perdamaian.html',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path><path d="M9 12.2l2 2 4-4.2"></path></svg>',
  },
  research: {
    img: imgResearch,
    imgPos: 'center center',
    alt: 'Praktik pengumpulan data dan kajian lapangan di Gampong Pante Lhong',
    kicker: 'Pendekatan Gerakan 01 · Research & Publication',
    title: 'Riset & Publikasi: Fondasi Pengetahuan dan Data',
    desc: 'Menghasilkan kajian dan publikasi berbasis data serta bukti lapangan sebagai landasan ilmiah dalam merumuskan program, kebijakan, dan gerakan SAJAN.',
    ctaText: 'Pelajari lebih lanjut',
    ctaHref: 'pendekatan-riset.html',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19v20H6.5a2.5 2.5 0 0 1 0-5H19"></path><path d="M8.5 7h6.5"></path><path d="M8.5 11h4.5"></path></svg>',
  },
  advocacy: {
    img: imgAdvocacy,
    imgPos: 'center 24%',
    alt: 'Poster Sharing Session Grow to Greatness bersama Bilal Faranov kolaborasi SAJAN, hunter.edu, dan sincerelyyou.id',
    kicker: 'Pendekatan Gerakan 02 · Advocacy, Campaign & Education',
    title: 'Advokasi, Kampanye & Edukasi: Transformasi Sosial Lintas Sektor',
    desc: 'Mengawal setiap isu yang diperjuangkan SAJAN melalui advokasi kebijakan, kampanye publik di media sosial, serta edukasi yang membangun kesadaran dan partisipasi masyarakat.',
    ctaText: 'Pelajari lebih lanjut',
    ctaHref: 'pendekatan-advokasi.html',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2.5l5.5 4V6L6.5 10H4a1 1 0 0 0-1 1Z"></path><path d="M16 9a4 4 0 0 1 0 6"></path><path d="M18.8 6.5a7.5 7.5 0 0 1 0 11"></path></svg>',
  },
};

const fgButtons = document.querySelectorAll('[data-fg-key]');
const stageImg = document.getElementById('fg-stage-img');
const stageBadge = document.getElementById('fg-stage-badge');
const stageIcon = document.getElementById('fg-stage-icon');
const stageKicker = document.getElementById('fg-stage-kicker');
const stageTitle = document.getElementById('fg-stage-title');
const stageDesc = document.getElementById('fg-stage-desc');
const stageCta = document.getElementById('fg-stage-cta');
const stageCtaText = document.getElementById('fg-stage-cta-text');

function activateFocusItem(key) {
  const item = fgData[key];
  if (!item) return;

  fgButtons.forEach((btn) => {
    const active = btn.dataset.fgKey === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  if (stageImg) {
    stageImg.src = item.img;
    stageImg.alt = item.alt;
    stageImg.style.objectPosition = item.imgPos || 'center center';
  }
  if (stageBadge) {
    stageBadge.className = `fg-stage-badge fg-stage-badge--${key}`;
  }
  if (stageIcon) stageIcon.innerHTML = item.iconSvg;
  if (stageKicker) stageKicker.textContent = item.kicker;
  if (stageTitle) stageTitle.textContent = item.title;
  if (stageDesc) stageDesc.textContent = item.desc;
  if (stageCta) stageCta.setAttribute('href', item.ctaHref);
  if (stageCtaText) stageCtaText.textContent = item.ctaText;
}

fgButtons.forEach((btn) => {
  btn.addEventListener('click', () => activateFocusItem(btn.dataset.fgKey));
  btn.addEventListener('mouseenter', () => activateFocusItem(btn.dataset.fgKey));
});
