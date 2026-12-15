const languageToggle = document.getElementById('languageToggle');
const provinceSelect = document.getElementById('provinceSelect');
const findServices = document.getElementById('findServices');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const installButton = document.getElementById('installButton');
const communityProvince = document.getElementById('communityProvince');
const findJobTraining = document.getElementById('findJobTraining');
let currentLanguage = 'en';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeToggle.innerHTML = `<span aria-hidden="true">${isDark ? '☀' : '◐'}</span>`;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', currentLanguage === 'en'
    ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
    : (isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#10162a' : '#263677');
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('pathwaysCanadaTheme') || 'light'; } catch { /* Use the default theme when storage is unavailable. */ }
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try { localStorage.setItem('pathwaysCanadaTheme', nextTheme); } catch { /* Theme still works for this visit. */ }
});

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', currentLanguage === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة'));
  mainNav.classList.toggle('is-open', open);
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Open menu' : 'فتح القائمة');
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Open menu' : 'فتح القائمة');
    menuToggle.focus();
  }
});

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
let scrollFrame = false;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = true;
  window.requestAnimationFrame(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
    backToTop.classList.toggle('is-visible', window.scrollY > 520);
    scrollFrame = false;
  });
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
    const icon = [...element.children].find((child) => child.getAttribute('aria-hidden') === 'true');
    element.textContent = element.dataset[language];
    if (icon) {
      element.append(document.createTextNode(' '), icon);
    }
  });
  document.querySelectorAll('[data-placeholder-en]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === 'ar' ? 'Ar' : 'En'}`];
  });
  languageToggle.textContent = language === 'en' ? 'عربي' : 'English';
  languageToggle.setAttribute('aria-label', language === 'en' ? 'Switch to Arabic' : 'Switch to English');
  applyTheme(document.documentElement.dataset.theme || 'light');
  const menuIsOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-label', language === 'en' ? (menuIsOpen ? 'Close menu' : 'Open menu') : (menuIsOpen ? 'إغلاق القائمة' : 'فتح القائمة'));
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

communityProvince?.addEventListener('change', () => {
  const place = communityProvince.value;
  document.querySelectorAll('[data-community-search]').forEach((link) => {
    const phrase = link.dataset.communitySearch;
    const query = encodeURIComponent(`${phrase}${place ? ` ${place}` : ''}`);
    const type = link.href.includes('/pages/') ? 'pages' : 'groups';
    link.href = `https://www.facebook.com/search/${type}/?q=${query}`;
  });
  const trainingHint = document.getElementById('trainingHint');
  if (trainingHint) trainingHint.textContent = place
    ? (currentLanguage === 'en' ? `Your training search will focus on ${place}.` : `سيتركز بحث التدريب على ${place}.`)
    : (currentLanguage === 'en' ? 'Select a province above to make the search more specific.' : 'اختر مقاطعتك أعلاه لتحديد البحث بشكل أدق.');
});

findJobTraining?.addEventListener('click', () => {
  const place = communityProvince?.value || '';
  const query = new URLSearchParams({ q: `${place ? `${place} ` : ''}newcomer employment services job training programs Canada` });
  window.open(`https://www.google.com/search?${query.toString()}`, '_blank', 'noopener,noreferrer');
});

document.getElementById('nationalityFinder')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const nationality = document.getElementById('nationalityInput').value.trim();
  if (!nationality) return;
  const place = communityProvince?.value || 'Canada';
  const results = document.getElementById('nationalityResults');
  results.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = currentLanguage === 'en' ? `${nationality} community links for ${place}` : `روابط جالية ${nationality} في ${place}`;
  results.append(title);
  const links = [
    {
      text: currentLanguage === 'en' ? 'Search Facebook groups ↗' : 'ابحث عن مجموعات فيسبوك ↗',
      href: `https://www.facebook.com/search/groups/?q=${encodeURIComponent(`${nationality} community ${place}`)}`
    },
    {
      text: currentLanguage === 'en' ? 'Search Facebook pages ↗' : 'ابحث عن صفحات فيسبوك ↗',
      href: `https://www.facebook.com/search/pages/?q=${encodeURIComponent(`${nationality} association ${place}`)}`
    },
    {
      text: currentLanguage === 'en' ? 'Search community organizations ↗' : 'ابحث عن منظمات الجالية ↗',
      href: `https://www.google.com/search?q=${encodeURIComponent(`${nationality} community association ${place} Canada`)}`
    }
  ];
  const list = document.createElement('div');
  list.className = 'nationality-result-links';
  links.forEach((item) => {
    const link = document.createElement('a');
    link.href = item.href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = item.text;
    list.append(link);
  });
  results.append(list);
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
