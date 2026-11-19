(function () {
    const API_BASE_URL = window.INDIGO_API_BASE_URL || 'http://127.0.0.1:8000';
    const form = document.getElementById('loginForm');

    if (!form) return;

    document.addEventListener('submit', async event => {
        if (event.target !== form) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        const token = document.getElementById('passwordField')?.value.trim();
        if (!token) {
            alert('Enter the local administrator token.');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/admin/pieces?limit=1`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.status === 401) {
                alert('Invalid administrator token.');
                return;
            }
            if (response.status === 503) {
                alert('Administrator authentication is not configured on the API.');
                return;
            }
            if (!response.ok) throw new Error(`API returned ${response.status}`);

            sessionStorage.setItem('indigoAdminToken', token);
            window.location.href = 'dashboard.html';
        } catch (error) {
            alert('Unable to reach the local API. Start the API and try again.');
            console.error(error);
        }
    }, true);
})();
