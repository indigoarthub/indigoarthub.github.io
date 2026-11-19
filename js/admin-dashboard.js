(function () {
    const API_BASE_URL = window.INDIGO_API_BASE_URL || 'http://127.0.0.1:8000';
    const token = sessionStorage.getItem('indigoAdminToken');
    const grid = document.getElementById('mainGalleryGrid');
    const count = document.getElementById('artworkCount');

    if (!grid || !count) return;
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[character]));

    const imageUrl = value => value
        ? (value.startsWith('http') ? value : `${API_BASE_URL}${value}`)
        : '../assets/images/site/gallery-bg.webp';

    function renderPieces(pieces) {
        count.textContent = `${pieces.length} artwork${pieces.length === 1 ? '' : 's'} in the local API`;
        grid.innerHTML = pieces.map(piece => `
            <div class="art-card" data-status="${escapeHtml(piece.status)}">
                <div class="art-img">
                    <img src="${escapeHtml(imageUrl(piece.image_url))}" alt="${escapeHtml(piece.title)}">
                    <span class="tag">${escapeHtml(piece.category)}</span>
                </div>
                <div class="art-info">
                    <h3>${escapeHtml(piece.title)}</h3>
                    <p>By ${escapeHtml(piece.artist)}</p>
                    <p>Status: <strong>${escapeHtml(piece.status)}</strong></p>
                    <span class="price">₦${Number(piece.price_ngn).toLocaleString()}</span>
                </div>
            </div>
        `).join('');
    }

    async function loadAdminPieces() {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/pieces`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.status === 401) {
                sessionStorage.removeItem('indigoAdminToken');
                window.location.href = 'login.html';
                return;
            }
            if (response.status === 503) throw new Error('Administrator authentication is not configured.');
            if (!response.ok) throw new Error(`API returned ${response.status}`);
            renderPieces(await response.json());
        } catch (error) {
            count.textContent = error.message;
            grid.innerHTML = '';
            console.error(error);
        }
    }

    loadAdminPieces();
})();
