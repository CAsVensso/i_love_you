
/* =========================================
   THE DAYS WE KEEP
   INTERACTIONS
   ========================================= */


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* PHOTO LIGHTBOX */

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');

const closeButton = document.getElementById('lightboxClose');
const prevButton = document.getElementById('lightboxPrev');
const nextButton = document.getElementById('lightboxNext');

const photoCards = Array.from(
    document.querySelectorAll('.photo-card')
);

const photos = photoCards.map(card => ({
    src: card.querySelector('img').src,
    alt: card.querySelector('img').alt,
    caption: card.querySelector('figcaption')?.textContent || ''
}));

let currentPhoto = 0;
let touchStartX = 0;


function showPhoto(index) {

    if (!photos.length) return;

    currentPhoto = (index + photos.length) % photos.length;

    const photo = photos[currentPhoto];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    lightboxCaption.textContent = photo.caption;

    lightboxCounter.textContent =
        String(currentPhoto + 1).padStart(2, '0') +
        ' / ' +
        String(photos.length).padStart(2, '0');
}


function openLightbox(index) {

    showPhoto(index);

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');

    document.body.classList.add('lightbox-open');

    closeButton.focus();
}


function closeLightbox() {

    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('lightbox-open');
}


photoCards.forEach((card, index) => {

    card.addEventListener('click', () => {
        openLightbox(index);
    });

});


closeButton.addEventListener('click', closeLightbox);


prevButton.addEventListener('click', () => {
    showPhoto(currentPhoto - 1);
});


nextButton.addEventListener('click', () => {
    showPhoto(currentPhoto + 1);
});


lightbox.addEventListener('click', event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


document.addEventListener('keydown', event => {

    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'Escape') {
        closeLightbox();
    }

    if (event.key === 'ArrowLeft') {
        showPhoto(currentPhoto - 1);
    }

    if (event.key === 'ArrowRight') {
        showPhoto(currentPhoto + 1);
    }

});


/* MOBILE SWIPE */

lightbox.addEventListener('touchstart', event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


lightbox.addEventListener('touchend', event => {

    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 50) return;

    if (difference < 0) {
        showPhoto(currentPhoto + 1);
    } else {
        showPhoto(currentPhoto - 1);
    }

}, { passive: true });
