const API_URL = 'https://disease.sh/v3/covid-19';
const loader = document.getElementById('loader');
const errorBanner = document.getElementById('error-banner');

async function fetchGlobalData() {
    showLoader();
    try {
        const res = await fetch(`${API_URL}/all`);
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        updateUI(data);
        hideError();
    } catch (err) {
        showError();
    } finally {
        hideLoader();
    }
}
function updateUI(data) {
    document.getElementById('active-count').textContent = data.active.toLocaleString();
    document.getElementById('recovered-count').textContent = data.recovered.toLocaleString();
    document.getElementById('deaths-count').textContent = data.deaths.toLocaleString();
}
fetchGlobalData();
const searchInput = document.getElementById('search');
searchInput.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            showLoader();
            try {
                const res = await fetch(`${API_URL}/countries/${query}`);
                if (!res.ok) throw new Error('Country not found');
                const data = await res.json();
                updateUI(data);
            } catch (err) {
                showError();
            } finally {
                hideLoader();
            }
        }
    }
});
function showLoader() { loader.classList.remove('hidden'); }
function hideLoader() { loader.classList.add('hidden'); }
function showError() { errorBanner.classList.remove('hidden'); }
function hideError() { errorBanner.classList.add('hidden'); }