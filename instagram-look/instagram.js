const articles = {
  valencia: {
    name: 'Valencia Marathon 2026',
    headline: 'Zur Halbzeit auf Kurs für eine Million Euro',
    link: 'https://spoferan.com/magazine/valencia-marathon-2026-ergebnisse-alina-reh-esther-pfeiffer',
    sticker: 'Rennbericht lesen',
  },
  nordsee: {
    name: 'EWE Nordseelauf 2027',
    headline: 'Zwei Wochen später waren alle Plätze weg',
    link: 'https://spoferan.com/magazine/anmeldung-ewe-nordseelauf-2027-geoeffnet-strecke-preise-und-jubilaeumsparty',
    sticker: 'Route und Anmeldung',
  },
  hochkoenig: {
    name: 'Everesting Hochkönig 2027',
    headline: 'Dieser Everest hat einen Sessellift',
    link: 'https://spoferan.com/magazine/everesting-hochkoenig-2027-8848-hoehenmeter-in-24-stunden-in-maria-alm',
    sticker: 'Zur Challenge',
  },
};
const looks = [
  ['Dunkler Verlauf', '01-dunkler-verlauf'],
  ['Rot-Grün vertikal', '02-rot-gruen'],
  ['Fotofinish', '03-fotofinish'],
  ['Rahmen', '04-rahmen'],
  ['Schräge', '05-schraege'],
  ['Rot links, Grün rechts', '06-rot-gruen-horizontal'],
];
const LINK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 7H7a5 5 0 0 0 0 10h2"/><path d="M15 7h2a5 5 0 0 1 0 10h-2"/><path d="M8 12h8"/></svg>';

const topicButtons = [...document.querySelectorAll('[data-topic]')];
const gallery = document.querySelector('#gallery');
const heading = document.querySelector('#story-heading');
const articleLink = document.querySelector('#article');
const preview = document.querySelector('#preview');
const previewTitle = document.querySelector('#preview-title');
const previewShot = document.querySelector('#preview-shot');
const previewCount = document.querySelector('#preview-count');
let topic = 'valencia';
let visibleIndex = 0;

const imagePath = (index) => `bilder/${topic}/${looks[index][1]}.webp`;
const originalPreviews = looks.map(([title], index) => ({ title, build: () => buildShot(index) }));
const revisionLinks = [...document.querySelectorAll('[data-revision]')];
const revisionPreviews = revisionLinks.map((link) => ({
  title: link.dataset.revision,
  feed: link.classList.contains('shot-feed'),
  build() {
    const shot = document.createElement('div');
    shot.className = link.classList.contains('shot-feed') ? 'shot shot-feed' : 'shot';
    const image = link.querySelector('img').cloneNode();
    image.alt = 'Silvesterläufe 2026 · Wo du noch einen Startplatz bekommst';
    image.loading = 'eager';
    shot.append(image);
    return shot;
  },
}));
let activePreviews = originalPreviews;

// Story-Bild mit angedeuteter Instagram-Oberfläche und Link-Sticker
function buildShot(index) {
  const article = articles[topic];
  const shot = document.createElement('div');
  shot.className = 'shot';
  const image = new Image(1080, 1920);
  image.src = imagePath(index);
  image.alt = `${article.name} · ${looks[index][0]} · ${article.headline}`;
  image.decoding = 'async';
  const ui = document.createElement('span');
  ui.className = 'shot-ui';
  ui.setAttribute('aria-hidden', 'true');
  ui.innerHTML = '<span class="shot-bar"></span><span class="shot-acc"><i>S</i>spoferan <small>1 Std.</small></span>';
  const sticker = document.createElement('span');
  sticker.className = 'sticker';
  sticker.setAttribute('aria-hidden', 'true');
  sticker.innerHTML = LINK_ICON;
  const label = document.createElement('span');
  label.textContent = article.sticker;
  sticker.append(label);
  shot.append(image, ui, sticker);
  return shot;
}

function showImage(index) {
  visibleIndex = (index + activePreviews.length) % activePreviews.length;
  const entry = activePreviews[visibleIndex];
  previewTitle.textContent = entry.title;
  previewCount.textContent = `${visibleIndex + 1} / ${activePreviews.length}`;
  previewShot.classList.toggle('shot-preview-feed', Boolean(entry.feed));
  previewShot.replaceChildren(entry.build());
}

function openPreview(entries, index) {
  activePreviews = entries;
  showImage(index);
  preview.showModal();
}

function showTopic(key) {
  topic = key;
  const article = articles[key];
  heading.textContent = article.headline;
  articleLink.href = article.link;
  topicButtons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.topic === key));

  gallery.replaceChildren(...looks.map(([name], index) => {
    const figure = document.createElement('figure');
    figure.className = 'look';
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'look-open';
    open.setAttribute('aria-label', `${name} groß ansehen`);
    open.append(buildShot(index));
    open.addEventListener('click', () => {
      if (preview.showModal) openPreview(originalPreviews, index);
      else window.open(imagePath(index), '_blank', 'noopener');
    });
    const caption = document.createElement('figcaption');
    caption.textContent = name;
    figure.append(open, caption);
    return figure;
  }));
  gallery.scrollLeft = 0;
}

revisionLinks.forEach((link, index) => link.addEventListener('click', (event) => {
  if (!preview.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openPreview(revisionPreviews, index);
}));
topicButtons.forEach((button) => button.addEventListener('click', () => showTopic(button.dataset.topic)));
document.querySelector('#previous').addEventListener('click', () => showImage(visibleIndex - 1));
document.querySelector('#next').addEventListener('click', () => showImage(visibleIndex + 1));
preview.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showImage(visibleIndex - 1);
  if (event.key === 'ArrowRight') showImage(visibleIndex + 1);
});
// Klick neben die Vorschau schließt sie
preview.addEventListener('click', (event) => { if (event.target === preview) preview.close(); });
showTopic(topic);
