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