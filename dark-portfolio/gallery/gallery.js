const photosEndpoint = 'https://api.github.com/repos/JobinJohn24/Portfolio/contents/dark-portfolio/gallery/photos';
const photoCacheKey = 'portfolio-gallery-photos';
const supportedExtensions = new Set(['webp', 'jpg', 'jpeg', 'png', 'avif']);

const galleryGrid = document.getElementById('gallery-grid');
const galleryStatus = document.getElementById('gallery-status');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeButton = lightbox.querySelector('[data-lightbox-close]');
const previousButton = lightbox.querySelector('[data-lightbox-previous]');
const nextButton = lightbox.querySelector('[data-lightbox-next]');

let photos = [];
let captionOverrides = {};
let activePhotoIndex = 0;
let returnFocusTo = null;

function titleFromFilename(filename) {
    const withoutExtension = filename.replace(/\.[^.]+$/, '');
    const words = withoutExtension.replace(/[-_]+/g, ' ').trim();

    return words.replace(/\b\w/g, character => character.toUpperCase());
}

function isPhotoFile(file) {
    const extension = file.name.split('.').pop()?.toLowerCase();
    return file.type === 'file' && supportedExtensions.has(extension);
}

function readCachedPhotos() {
    try {
        const cached = sessionStorage.getItem(photoCacheKey);
        if (cached === null) return null;

        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.every(name => typeof name === 'string')) {
            return parsed;
        }
    } catch (error) {
        console.warn('Unable to read cached gallery photos:', error);
    }

    return null;
}

async function fetchPhotoNames() {
    const cachedPhotos = readCachedPhotos();
    if (cachedPhotos !== null) return cachedPhotos;

    const response = await fetch(photosEndpoint, {
        headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) {
        throw new Error(`GitHub returned ${response.status} while loading photos.`);
    }

    const contents = await response.json();
    if (!Array.isArray(contents)) {
        throw new Error('GitHub returned an unexpected photo list.');
    }

    const names = contents.filter(isPhotoFile).map(file => file.name);
    try {
        sessionStorage.setItem(photoCacheKey, JSON.stringify(names));
    } catch (error) {
        console.warn('Unable to cache gallery photos for this session:', error);
    }

    return names;
}

async function fetchCaptionOverrides() {
    try {
        const response = await fetch('./captions.json', {
            headers: { Accept: 'application/json' },
        });
        if (response.status === 404) return {};
        if (!response.ok) {
            throw new Error(`Caption file returned ${response.status}.`);
        }

        const captions = await response.json();
        if (!captions || typeof captions !== 'object' || Array.isArray(captions)) {
            throw new Error('Caption file must contain a filename-to-name object.');
        }

        return captions;
    } catch (error) {
        console.warn('Unable to load custom photo captions; using filenames instead:', error);
        return {};
    }
}

function detailsForPhoto(filename) {
    const customDetails = captionOverrides[filename];
    const hasCustomDetails = customDetails && typeof customDetails === 'object' && !Array.isArray(customDetails);
    const topic = hasCustomDetails ? customDetails.topic : customDetails;
    const caption = hasCustomDetails ? customDetails.caption : '';

    return {
        topic: typeof topic === 'string' && topic.trim()
            ? topic.trim()
            : titleFromFilename(filename),
        caption: typeof caption === 'string' ? caption.trim() : '',
    };
}

function renderPhotos() {
    galleryGrid.replaceChildren();

    photos.forEach(({ filename, topic, caption }, index) => {
        const button = document.createElement('button');
        button.className = 'gallery-card';
        button.type = 'button';
        button.setAttribute('aria-label', `View ${topic}`);

        const image = document.createElement('img');
        image.src = `./photos/${encodeURIComponent(filename)}`;
        image.alt = topic;
        image.loading = 'lazy';
        image.decoding = 'async';

        const label = document.createElement('span');
        label.className = 'polaroid-label';
        const topicLabel = document.createElement('span');
        topicLabel.className = 'polaroid-topic';
        topicLabel.textContent = topic;
        const captionLabel = document.createElement('span');
        captionLabel.className = 'polaroid-caption';
        captionLabel.textContent = caption;
        label.append(topicLabel, captionLabel);

        button.append(image, label);
        button.addEventListener('click', () => openLightbox(index, button));
        galleryGrid.append(button);
    });
}

function showPhoto(index) {
    activePhotoIndex = (index + photos.length) % photos.length;
    const { filename, topic, caption } = photos[activePhotoIndex];

    lightboxImage.src = `./photos/${encodeURIComponent(filename)}`;
    lightboxImage.alt = topic;
    lightboxCaption.textContent = caption ? `${topic} — ${caption}` : topic;
}

function openLightbox(index, trigger) {
    if (photos.length === 0) return;

    returnFocusTo = trigger;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeButton.focus();
}

function closeLightbox() {
    if (lightbox.hidden) return;

    lightbox.hidden = true;
    lightboxImage.removeAttribute('src');
    document.body.style.overflow = '';
    returnFocusTo?.focus();
}

function moveLightbox(step) {
    showPhoto(activePhotoIndex + step);
}

closeButton.addEventListener('click', closeLightbox);
previousButton.addEventListener('click', () => moveLightbox(-1));
nextButton.addEventListener('click', () => moveLightbox(1));

lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', event => {
    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveLightbox(-1);
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        moveLightbox(1);
    } else if (event.key === 'Tab') {
        const focusableButtons = [closeButton, previousButton, nextButton];
        const firstButton = focusableButtons[0];
        const lastButton = focusableButtons[focusableButtons.length - 1];

        if (event.shiftKey && document.activeElement === firstButton) {
            event.preventDefault();
            lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
            event.preventDefault();
            firstButton.focus();
        }
    }
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    const [top, middle, bottom] = menuToggle.querySelectorAll('span');
    top.style.transform = 'none';
    middle.style.opacity = '1';
    bottom.style.transform = 'none';
}

menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));

    const [top, middle, bottom] = menuToggle.querySelectorAll('span');
    if (isOpen) {
        top.style.transform = 'rotate(45deg) translate(5px, 5px)';
        middle.style.opacity = '0';
        bottom.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        closeMenu();
    }
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeMenu();
    });
});

async function loadGallery() {
    try {
        const names = await fetchPhotoNames();

        if (names.length === 0) {
            galleryStatus.textContent = 'No photos uploaded yet.';
            galleryStatus.hidden = false;
            return;
        }

        captionOverrides = await fetchCaptionOverrides();
        photos = names.map(filename => ({
            filename,
            ...detailsForPhoto(filename),
        }));
        renderPhotos();
        galleryStatus.textContent = '';
        galleryStatus.hidden = true;
    } catch (error) {
        console.error('Unable to load gallery photos:', error);
        galleryStatus.textContent = 'Photos could not be loaded. Please try again later.';
        galleryStatus.hidden = false;
    }
}

loadGallery();
