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
  ['Rot-Grün', '02-rot-gruen'],
  ['Fotofinish', '03-fotofinish'],
  ['Rahmen', '04-rahmen'],
  ['Schräge', '05-schraege'],
];

const topicButtons = [...document.querySelectorAll('[data-topic]')];
const gallery = document.querySelector('#gallery');
const heading = document.querySelector('#story-heading');
const articleLink = document.querySelector('#article');
const preview = document.querySelector('#preview');
const previewTitle = document.querySelector('#preview-title');
const previewImage = document.querySelector('#preview-image');
const original = document.querySelector('#original');
let topic = 'valencia';
let visibleIndex = 0;

function imagePath(index) {
  return `bilder/${topic}/${looks[index][1]}.webp`;
}

function showImage(index) {
  visibleIndex = (index + looks.length) % looks.length;
  const [name] = looks[visibleIndex];
  previewTitle.textContent = name;
  previewImage.src = imagePath(visibleIndex);
  previewImage.alt = `${articles[topic].headline} · ${name}`;
  original.href = previewImage.src;
}

function showTopic(key) {
  topic = key;
  const article = articles[key];
  heading.textContent = article.headline;
  articleLink.href = article.link;
  articleLink.textContent = article.sticker;
  topicButtons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.topic === key));

  gallery.replaceChildren(...looks.map(([name], index) => {
    const figure = document.createElement('figure');
    const link = document.createElement('a');
    const image = new Image(1080, 1920);
    const caption = document.createElement('figcaption');
    caption.textContent = name;
    image.alt = `${article.name} · ${name} · ${article.headline}`;
    image.src = imagePath(index);
    link.href = image.src;
    link.setAttribute('aria-label', `${name} in voller Größe ansehen`);
    link.append(image);
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !preview.showModal) return;
      event.preventDefault();
      showImage(index);
      preview.showModal();
    });
    figure.append(link, caption);
    return figure;
  }));
}

topicButtons.forEach((button) => button.addEventListener('click', () => showTopic(button.dataset.topic)));
document.querySelector('#previous').addEventListener('click', () => showImage(visibleIndex - 1));
document.querySelector('#next').addEventListener('click', () => showImage(visibleIndex + 1));
preview.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showImage(visibleIndex - 1);
  if (event.key === 'ArrowRight') showImage(visibleIndex + 1);
});
showTopic(topic);
