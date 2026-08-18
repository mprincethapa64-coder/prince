// ===== Product Data =====
const products = [
    {
        id: 1,
        caliber: '9mm Luger',
        name: 'FMJ Range Pack',
        category: 'pistol',
        specs: ['115 gr', 'FMJ', '50 Rounds'],
        price: '₹1,299',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 2,
        caliber: '.45 ACP',
        name: 'Self Defense HP',
        category: 'pistol',
        specs: ['230 gr', 'Hollow Point', '20 Rounds'],
        price: '₹1,599',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 3,
        caliber: '.40 S&W',
        name: 'Practice Ammo',
        category: 'pistol',
        specs: ['180 gr', 'FMJ', '50 Rounds'],
        price: '₹1,449',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 4,
        caliber: '.223 / 5.56',
        name: 'NATO Spec FMJ',
        category: 'rifle',
        specs: ['55 gr', 'FMJ', '20 Rounds'],
        price: '₹1,899',
        badge: 'Popular',
        badgeType: 'popular',
    },
    {
        id: 5,
        caliber: '.308 Win',
        name: 'Match Grade',
        category: 'rifle',
        specs: ['168 gr', 'BTHP', '20 Rounds'],
        price: '₹2,499',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 6,
        caliber: '.30-06 Springfield',
        name: 'Hunting Soft Point',
        category: 'rifle',
        specs: ['150 gr', 'SP', '20 Rounds'],
        price: '₹2,199',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 7,
        caliber: '7.62x39mm',
        name: 'Steel Case FMJ',
        category: 'rifle',
        specs: ['123 gr', 'FMJ', '20 Rounds'],
        price: '₹999',
        badge: 'Sale',
        badgeType: 'sale',
    },
    {
        id: 8,
        caliber: '12 Gauge',
        name: 'Buckshot Defense',
        category: 'shotgun',
        specs: ['00 Buck', '9 Pellet', '5 Shells'],
        price: '₹899',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 9,
        caliber: '12 Gauge',
        name: 'Birdshot Target',
        category: 'shotgun',
        specs: ['#7.5 Shot', '2-3/4"', '25 Shells'],
        price: '₹749',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 10,
        caliber: '20 Gauge',
        name: 'Slug Hunting',
        category: 'shotgun',
        specs: ['Rifled Slug', '2-3/4"', '5 Shells'],
        price: '₹699',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
    {
        id: 11,
        caliber: '.22 LR',
        name: 'Plinking Pack',
        category: 'specialty',
        specs: ['40 gr', 'LR', '100 Rounds'],
        price: '₹599',
        badge: 'Popular',
        badgeType: 'popular',
    },
    {
        id: 12,
        caliber: '.357 Magnum',
        name: 'Revolver Defense',
        category: 'specialty',
        specs: ['158 gr', 'JHP', '20 Rounds'],
        price: '₹1,799',
        badge: 'In Stock',
        badgeType: 'in-stock',
    },
];

// ===== DOM Elements =====
const header = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const productsGrid = document.getElementById('productsGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// ===== Render Products =====
function renderProducts(filter = 'all') {
    productsGrid.innerHTML = '';

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.dataset.category = product.category;

        const specsHTML = product.specs
            .map(spec => `<span class="spec-tag">${spec}</span>`)
            .join('');

        card.innerHTML = `
      <div class="product-header">
        <span class="product-caliber">${product.caliber}</span>
        <span class="product-badge ${product.badgeType}">${product.badge}</span>
      </div>
      <div class="product-body">
        <h4>${product.name}</h4>
        <div class="product-specs">${specsHTML}</div>
        <div class="product-footer">
          <span class="product-price">${product.price}</span>
          <button class="inquire-btn" data-product="${product.caliber} - ${product.name}">Inquire</button>
        </div>
      </div>
    `;

        productsGrid.appendChild(card);
    });

    attachInquireListeners();
}

// ===== Inquire Button — pre-fill contact form =====
function attachInquireListeners() {
    document.querySelectorAll('.inquire-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.dataset.product;
            document.getElementById('caliber').value = productName;
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== Filter Tabs =====
function setActiveFilter(filter) {
    filterTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === filter);
    });
    renderProducts(filter);
}

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => setActiveFilter(tab.dataset.filter));
});

// ===== Mobile Navigation =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== Header Scroll =====
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Contact Form =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) return;

    contactForm.reset();
    formSuccess.classList.add('show');

    setTimeout(() => {
        formSuccess.classList.remove('show');
    }, 4000);
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Initialize =====
renderProducts();
