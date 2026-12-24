const menu = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => nav.classList.toggle('open'));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('searchBtn').addEventListener('click', () => {
  const q = document.getElementById('drawSearch').value.trim();
  const box = document.getElementById('resultMessage');
  box.textContent = q
    ? `No verified result entry is currently published for “${q}”. Please check the official Kerala State Lotteries publication.`
    : 'Enter a lottery name or draw date. Only verified result references should be displayed here.';
});
document.getElementById('drawSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('searchBtn').click();
});
