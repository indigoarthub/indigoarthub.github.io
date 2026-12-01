(function () {
    const RATES = {
        NGN: { symbol: '₦', rate: 1 },
        USD: { symbol: '$', rate: 1 / 1500 },
        EUR: { symbol: '€', rate: 1 / 1600 },
        GBP: { symbol: '£', rate: 1 / 1900 }
    };

    let currentCurrency = localStorage.getItem('indigoCurrency') || 'NGN';

    function formatPrice(ngnAmount, currencyCode) {
        const config = RATES[currencyCode] || RATES.NGN;
        const converted = ngnAmount * config.rate;
        if (currencyCode === 'NGN') {
            return `₦${Math.round(converted).toLocaleString()}`;
        }
        return `${config.symbol}${Math.round(converted).toLocaleString()}`;
    }

    function updateAllPrices(currencyCode) {
        currentCurrency = currencyCode;
        localStorage.setItem('indigoCurrency', currentCurrency);
        document.querySelectorAll('[data-price-ngn]').forEach(el => {
            const ngn = Number(el.getAttribute('data-price-ngn'));
            if (!isNaN(ngn)) {
                el.textContent = formatPrice(ngn, currentCurrency);
            }
        });
    }

    window.IndigoCurrency = {
        setCurrency: updateAllPrices,
        format: formatPrice,
        getCurrent: () => currentCurrency
    };

    document.addEventListener('DOMContentLoaded', () => {
        const selector = document.getElementById('currencySelector');
        if (selector) {
            selector.value = currentCurrency;
            updateAllPrices(currentCurrency);
            selector.addEventListener('change', (e) => {
                updateAllPrices(e.target.value);
            });
        } else {
            updateAllPrices(currentCurrency);
        }
    });
})();
