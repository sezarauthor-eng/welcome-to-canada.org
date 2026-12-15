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
  updateJobProgress();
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

const jobChecks = [...document.querySelectorAll('.lesson-check')];
const progressCount = document.getElementById('progressCount');
const progressBar = document.getElementById('progressBar');
const progressMessage = document.getElementById('progressMessage');
const checklistKey = 'pathwaysCanadaJobCourseV1';

function readCompletedLessons() {
  try {
    return JSON.parse(localStorage.getItem(checklistKey) || '[]');
  } catch {
    return [];
  }
}

function updateJobProgress() {
  if (!progressCount || !progressBar || !progressMessage) return;
  const completed = jobChecks.filter((checkbox) => checkbox.checked).length;
  progressCount.textContent = `${completed} / ${jobChecks.length}`;
  progressBar.style.width = `${jobChecks.length ? (completed / jobChecks.length) * 100 : 0}%`;
  progressMessage.textContent = completed === jobChecks.length
    ? (currentLanguage === 'en' ? 'All five lessons complete. Keep building your plan one application at a time.' : 'أكملت الدروس الخمسة. واصل بناء خطتك مع كل طلب توظيف.')
    : (currentLanguage === 'en' ? 'Start with any lesson. Your checklist is saved only in this browser.' : 'ابدأ بأي درس. تُحفظ قائمة الإنجاز في هذا المتصفح فقط.');
}

const completedLessons = readCompletedLessons();
jobChecks.forEach((checkbox) => {
  checkbox.checked = completedLessons.includes(checkbox.dataset.lesson);
  checkbox.closest('.lesson-card').classList.toggle('is-done', checkbox.checked);
  checkbox.addEventListener('change', () => {
    checkbox.closest('.lesson-card').classList.toggle('is-done', checkbox.checked);
    const nextCompleted = jobChecks.filter((item) => item.checked).map((item) => item.dataset.lesson);
    try {
      localStorage.setItem(checklistKey, JSON.stringify(nextCompleted));
    } catch {
      // Progress still works for this visit when browser storage is unavailable.
    }
    updateJobProgress();
  });
});
updateJobProgress();
