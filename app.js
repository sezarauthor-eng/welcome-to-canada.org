const languageToggle = document.getElementById('languageToggle');
const provinceSelect = document.getElementById('provinceSelect');
const findServices = document.getElementById('findServices');
let currentLanguage = 'en';

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-placeholder-en]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === 'ar' ? 'Ar' : 'En'}`];
  });
  languageToggle.textContent = language === 'en' ? 'عربي' : 'English';
  languageToggle.setAttribute('aria-label', language === 'en' ? 'Switch to Arabic' : 'Switch to English');
}

languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'ar' : 'en'));

findServices.addEventListener('click', () => {
  const place = provinceSelect.value;
  if (!place) {
    provinceSelect.focus();
    document.getElementById('locationHint').textContent = currentLanguage === 'en'
      ? 'Choose a province or territory first.'
      : 'اختر مقاطعة أو إقليماً أولاً.';
    return;
  }
  const query = new URLSearchParams({
    q: `${place} newcomer settlement services site:canada.ca OR site:ircc.canada.ca`
  });
  window.open(`https://www.google.com/search?${query.toString()}`, '_blank', 'noopener,noreferrer');
});

document.getElementById('googleSearch').addEventListener('submit', (event) => {
  event.preventDefault();
  const phrase = document.getElementById('searchQuery').value.trim();
  if (!phrase) {
    document.getElementById('searchQuery').focus();
    return;
  }
  const query = new URLSearchParams({ q: `${phrase} site:canada.ca` });
  window.open(`https://www.google.com/search?${query.toString()}`, '_blank', 'noopener,noreferrer');
});
