function toggleMenu() {
    const nav = document.querySelector('.nav');
    if (nav.style.display === 'block') {
        nav.style.display = '';
    } else {
        nav.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

    // If on puppies page, load data
    const grid = document.getElementById('puppy-grid');
    if (grid) {
        fetch('puppies.json')
            .then(r => r.json())
            .then(data => {
                window._puppies = data;
                renderPuppies(data);
            })
            .catch(err => {
                grid.innerHTML = '<p>Unable to load puppies at this time.</p>';
                console.error(err);
            });
    }
});

function formatUSD(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

function renderPuppies(list) {
    const grid = document.getElementById('puppy-grid');
    grid.innerHTML = '';
    list.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'puppy-card';
        card.innerHTML = `
      <img src="${p.image}" alt="${p.name} - Great Dane puppy" loading="lazy" />
      <div class="info">
        <h3>${p.name}</h3>
        <p>Adoption Fee: ${formatUSD(p.fee)}</p>
      </div>
    `;
        card.addEventListener('click', () => openModal(p));
        grid.appendChild(card);
    });
}

function openModal(p) {
    const modal = document.getElementById('modal');
    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-img').alt = p.name;
    document.getElementById('modal-name').textContent = p.name;
    document.getElementById('modal-fee').textContent = 'Adoption Fee: ' + formatUSD(p.fee);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById('modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

function filterPuppies() {
    const q = document.getElementById('search').value.toLowerCase();
    const filtered = (window._puppies || []).filter(p => p.name.toLowerCase().includes(q));
    renderPuppies(filtered);
}

function sortPuppies() {
    const val = document.getElementById('sort').value;
    const list = [...(window._puppies || [])];
    if (val === 'name-asc') { list.sort((a, b) => a.name.localeCompare(b.name)); }
    if (val === 'name-desc') { list.sort((a, b) => b.name.localeCompare(a.name)); }
    if (val === 'fee-asc') { list.sort((a, b) => a.fee - b.fee); }
    if (val === 'fee-desc') { list.sort((a, b) => b.fee - a.fee); }
    renderPuppies(list);
}

function mailtoSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Great Dane Adoption Inquiry');
    const body = encodeURIComponent(`Name: ${name}Email: ${email} ${message}`);
    window.location.href = `mailto:fonbruno00@gmail.com?subject=${subject}&body=${body}`;
    return false;
}