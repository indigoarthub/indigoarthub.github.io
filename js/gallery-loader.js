(function () {
    const API_BASE_URL = window.INDIGO_API_BASE_URL || 'http://127.0.0.1:8000';
    const grid = document.querySelector('.gallery-grid');

    if (!grid) return;

    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[character]));

    const imageUrl = value => value
        ? (value.startsWith('http') ? value : `${API_BASE_URL}${value}`)
        : '../assets/images/site/gallery-bg.webp';

    async function loadPublicGallery() {
        try {
            const response = await fetch(`${API_BASE_URL}/pieces`);
            if (!response.ok) throw new Error(`API returned ${response.status}`);
            const pieces = await response.json();

            if (pieces.length === 0) return;

            grid.innerHTML = pieces.map(piece => `
                <div class="art-card" data-category="${escapeHtml(piece.category.toLowerCase())}">
                    <div class="art-img">
                        <img src="${escapeHtml(imageUrl(piece.image_url))}" alt="${escapeHtml(piece.title)}">
                        <span class="tag">${escapeHtml(piece.category)}</span>
                    </div>
                    <div class="art-info">
                        <h3>${escapeHtml(piece.title)}</h3>
                        <p>By ${escapeHtml(piece.artist)}</p>
                        ${piece.description ? `<p style="font-size: 0.85rem; color: #ccc; margin-bottom: 5px;">${escapeHtml(piece.description)}</p>` : ''}
                        <span class="price">₦${Number(piece.price_ngn).toLocaleString()}</span>
                    </div>
                </div>
            `).join('');

        } catch (error) {
            console.warn('Indigo Art Hub: API gallery load failed, falling back to static markup.', error);
        }
    }

    loadPublicGallery();
})();
