'use strict';
const viewer = document.querySelector('dialog');
const stage = document.querySelector('#slide');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
let slides = [];
let selected = 0;

function renderSlide() {
    const { kind, src } = slides[selected];
    const media = document.createElement(kind);
    const title = document.querySelector('#project-title').textContent;
    if (kind === 'img') media.alt = title + ' screenshot';
    if (kind === 'iframe') {
        media.title = title + ' gameplay video';
        media.allowFullscreen = true;
        media.referrerPolicy = 'strict-origin-when-cross-origin';
    }
    if (kind === 'video') {
        media.controls = true;
        media.playsInline = true;
    }
    media.src = src;
    stage.replaceChildren(media);
    previous.disabled = selected === 0;
    next.disabled = selected === slides.length - 1;
    document.querySelector('#counter').textContent = (selected + 1) + ' / ' + slides.length;
}

function openProject(button) {
    const project = projectData[button.dataset.project];
    const cover = button.querySelector('img') || button.closest('article').querySelector('img');
    slides = [...new Set([cover.getAttribute('src'), ...project.images])].map(src => ({kind:'img', src}));
    const links = document.querySelector('#project-links');
    links.replaceChildren();
    function addLink(label, url) {
        const anchor = document.createElement('a');
        anchor.textContent = label;
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noopener';
        links.append(anchor);
    }
    if (project.links.website?.endsWith('.mp4')) {
        slides.unshift({kind:'video',src:project.links.website});
        addLink('Open video', project.links.website);
    } else {
        if (project.youtube) {
            const id = new URL(project.youtube).pathname.split('/').pop();
            slides.unshift({kind:'iframe',src:'https://www.youtube-nocookie.com/embed/'+id});
            addLink('Watch on YouTube','https://www.youtube.com/watch?v='+id);
        }
        if (project.links.website) addLink('Project website',project.links.website);
    }
    if (project.links.appstore) addLink('Store listing',project.links.appstore);
    if (project.links.playstore) addLink('Google Play',project.links.playstore);
    selected = 0;
    document.querySelector('#project-title').textContent = project.title;
    document.querySelector('#description').textContent = project.description;
    viewer.showModal();
    renderSlide();
}
for (const button of document.querySelectorAll('[data-project]')) {
    button.addEventListener('click', () => openProject(button));
}
previous.addEventListener('click', () => { selected--; renderSlide(); });
next.addEventListener('click', () => { selected++; renderSlide(); });
viewer.addEventListener('close', () => stage.replaceChildren());
