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
            <div class="art-card" data-status="${escapeHtml(piece.status)}" data-id="${escapeHtml(piece.id)}">
                <div class="art-img">
                    <img src="${escapeHtml(imageUrl(piece.image_url))}" alt="${escapeHtml(piece.title)}">
                    <span class="tag">${escapeHtml(piece.category)}</span>
                </div>
                <div class="art-info">
                    <h3>${escapeHtml(piece.title)}</h3>
                    <p>By ${escapeHtml(piece.artist)}</p>
                    <p>Status: <strong style="color: ${piece.status === 'published' ? '#4CAF50' : '#D4AF37'};">${escapeHtml(piece.status)}</strong></p>
                    <span class="price">₦${Number(piece.price_ngn).toLocaleString()}</span>
                    <div style="margin-top: 15px; display: flex; gap: 8px;">
                        <button class="btn-outline toggle-status-btn" data-id="${escapeHtml(piece.id)}" data-next-status="${piece.status === 'published' ? 'draft' : 'published'}" style="flex: 1; height: 38px; font-size: 0.8rem; border-color: var(--gold); color: var(--gold);">
                            ${piece.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind status toggle handlers
        grid.querySelectorAll('.toggle-status-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const pieceId = btn.getAttribute('data-id');
                const nextStatus = btn.getAttribute('data-next-status');
                try {
                    const res = await fetch(`${API_BASE_URL}/admin/pieces/${pieceId}/status`, {
                        method: 'PATCH',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ status: nextStatus })
                    });
                    if (!res.ok) throw new Error('Failed to update status');
                    loadAdminPieces();
                } catch (err) {
                    alert('Error updating status: ' + err.message);
                }
            });
        });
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

    // Modal bindings
    const uploadModal = document.getElementById('uploadModal');
    const openUploadBtn = document.getElementById('openUpload');
    const closeModalBtn = document.getElementById('closeModal');
    const artworkForm = document.getElementById('artworkForm');

    if (openUploadBtn && uploadModal) {
        openUploadBtn.addEventListener('click', () => uploadModal.classList.add('active'));
    }
    if (closeModalBtn && uploadModal) {
        closeModalBtn.addEventListener('click', () => uploadModal.classList.remove('active'));
    }

    if (artworkForm) {
        artworkForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('artTitle').value.trim();
            const price = Number(document.getElementById('artPrice').value);
            const fileInput = document.getElementById('fileInput');

            try {
                // 1. Create draft piece
                const createRes = await fetch(`${API_BASE_URL}/pieces`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    json: undefined,
                    body: JSON.stringify({
                        title: title,
                        artist: "Admin Artisan",
                        category: "adire eleko bespoke couture",
                        price_ngn: price,
                        description: "Uploaded via Artist Portal Dashboard"
                    })
                });

                if (!createRes.ok) throw new Error('Failed to create artwork draft');
                const createdPiece = await createRes.json();

                // 2. Upload image if provided
                if (fileInput && fileInput.files[0]) {
                    const formData = new FormData();
                    formData.append('file', fileInput.files[0]);
                    const imgRes = await fetch(`${API_BASE_URL}/admin/pieces/${createdPiece.id}/image`, {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${token}` },
                        body: formData
                    });
                    if (!imgRes.ok) console.warn('Image upload failed, but piece was created.');
                }

                uploadModal.classList.remove('active');
                artworkForm.reset();
                loadAdminPieces();
            } catch (err) {
                alert('Upload error: ' + err.message);
            }
        });
    }

    loadAdminPieces();
})();
