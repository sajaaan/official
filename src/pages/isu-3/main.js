import './isu-3.css';
import { setFooterYear } from '../../shared/footer-year.js';
import { initLightbox } from '../../shared/lightbox.js';

setFooterYear();
initLightbox({ lightboxId: 'lb', triggerSelector: '.archive-btn' });
