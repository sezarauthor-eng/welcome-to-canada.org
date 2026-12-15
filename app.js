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
  updatePlanProgress();
  updateResourceFinder();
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

const planChecks = [...document.querySelectorAll('.plan-check')];
const planCount = document.getElementById('planCount');
const planBar = document.getElementById('planBar');
const planMessage = document.getElementById('planMessage');
const planStorageKey = 'pathwaysCanadaFirstMonthPlanV1';

function readCompletedPlanSteps() {
  try {
    return JSON.parse(localStorage.getItem(planStorageKey) || '[]');
  } catch {
    return [];
  }
}

function updatePlanProgress() {
  if (!planCount || !planBar || !planMessage) return;
  const completed = planChecks.filter((checkbox) => checkbox.checked).length;
  planCount.textContent = `${completed} / ${planChecks.length}`;
  planBar.style.width = `${planChecks.length ? (completed / planChecks.length) * 100 : 0}%`;
  planMessage.textContent = completed === planChecks.length
    ? (currentLanguage === 'en' ? 'Checklist complete. Keep this plan and update it as your needs change.' : 'اكتملت القائمة. احتفظ بالخطة وحدّثها إذا تغيرت احتياجاتك.')
    : (currentLanguage === 'en' ? 'Your progress is saved only in this browser.' : 'يُحفظ تقدمك في هذا المتصفح فقط.');
}

const completedPlanSteps = readCompletedPlanSteps();
planChecks.forEach((checkbox) => {
  checkbox.checked = completedPlanSteps.includes(checkbox.dataset.plan);
  checkbox.closest('.plan-card').classList.toggle('is-done', checkbox.checked);
  checkbox.addEventListener('change', () => {
    checkbox.closest('.plan-card').classList.toggle('is-done', checkbox.checked);
    const nextCompleted = planChecks.filter((item) => item.checked).map((item) => item.dataset.plan);
    try {
      localStorage.setItem(planStorageKey, JSON.stringify(nextCompleted));
    } catch {
      // The checklist remains usable for this visit if browser storage is unavailable.
    }
    updatePlanProgress();
  });
});
updatePlanProgress();
document.getElementById('printPlan').addEventListener('click', () => window.print());

const resourceCards = [...document.querySelectorAll('.resource-tile')];
const resourceSearch = document.getElementById('resourceSearch');
const resourceEmpty = document.getElementById('resourceEmpty');
const resourceFilters = [...document.querySelectorAll('.resource-filter')];
let activeResourceFilter = 'all';

function updateResourceFinder() {
  if (!resourceSearch || !resourceEmpty) return;
  const query = resourceSearch.value.trim().toLocaleLowerCase();
  let visible = 0;
  resourceCards.forEach((card) => {
    const matchesFilter = activeResourceFilter === 'all' || card.dataset.topic === activeResourceFilter;
    const matchesSearch = !query || card.textContent.toLocaleLowerCase().includes(query);
    card.hidden = !(matchesFilter && matchesSearch);
    if (!card.hidden) visible += 1;
  });
  resourceEmpty.hidden = visible > 0;
}

resourceFilters.forEach((button) => {
  button.addEventListener('click', () => {
    activeResourceFilter = button.dataset.filter;
    resourceFilters.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    updateResourceFinder();
  });
});
resourceSearch.addEventListener('input', updateResourceFinder);
updateResourceFinder();
