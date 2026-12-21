// ===== Menu =====
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(!menu.classList.contains('open'));
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) setMenu(false);
});

// ===== Focus tabs =====
const tabs = Array.from(document.querySelectorAll('.tab'));

function selectTab(tab) {
    tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('active', on);
    });
}

tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        selectTab(next);
        next.focus();
    });
});

// ===== Show more projects =====
const moreBtn = document.getElementById('moreBtn');
const grid = document.getElementById('projectGrid');

if (moreBtn && grid) {
    const moreLabel = moreBtn.textContent;
    moreBtn.addEventListener('click', () => {
        const open = grid.classList.toggle('show-all');
        moreBtn.setAttribute('aria-expanded', String(open));
        moreBtn.textContent = open ? 'Show fewer projects' : moreLabel;
    });
}

// ===== Photo overlay =====
const photoTile = document.getElementById('photoTile');
const photoOverlay = document.getElementById('photoOverlay');

function setPhoto(open) {
    photoOverlay.classList.toggle('active', open);
    photoOverlay.setAttribute('aria-hidden', String(!open));
}

photoTile.addEventListener('click', () => setPhoto(true));
photoTile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setPhoto(true);
    }
});
photoOverlay.addEventListener('click', () => setPhoto(false));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        setPhoto(false);
        setMenu(false);
    }
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add('in'));
}
