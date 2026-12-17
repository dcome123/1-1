// 화면 공통 동작: 햄버거 메뉴, 스크롤 반응, 맨 위로 버튼, 다크 모드, 등장 효과
// 흐름: 이벤트 → state 변경 → render

// STATE(상태)를 한 객체에 모아 둔 이유
// 1) 중앙 관리: 화면에 영향을 주는 값(메뉴, 스크롤, 테마)이 한곳에 있어 어디서 바뀌는지 바로 찾을 수 있습니다.
// 2) 일관성: 이벤트 핸들러는 state만 바꾸고, DOM은 render 함수만 고칩니다. 같은 state면 항상 같은 화면이 나옵니다.
// 3) 렌더 제어: render 함수가 state를 읽어 화면을 덮어쓰므로, 클래스를 여기저기서 직접 건드려 생기는 어긋남이 없습니다.
const uiState = {
  menuOpen: false,
  scrolled: false,
  showTop: false,
  theme: 'light'
};

const siteHeader = document.querySelector('.site-header');
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
const themeToggle = document.getElementById('theme-toggle');
const toTopButton = document.getElementById('to-top');

// ---------- render ----------
function renderMenu() {
  const { menuOpen } = uiState;
  if (menuOpen) {
    siteNav.classList.add('active');
    menuToggle.classList.add('active');
  } else {
    siteNav.classList.remove('active');
    menuToggle.classList.remove('active');
  }
  menuToggle.setAttribute('aria-expanded', String(menuOpen));
  menuToggle.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
}

function renderScroll() {
  const { scrolled, showTop } = uiState;
  siteHeader.classList.toggle('scrolled', scrolled);
  toTopButton.classList.toggle('show', showTop);
}

function renderTheme() {
  const isDark = uiState.theme === 'dark';
  // 1) data-theme 속성: CSS 변수([data-theme="dark"])를 바꿉니다.
  document.documentElement.setAttribute('data-theme', uiState.theme);
  // 2) 클래스 토글: body에 dark-mode 클래스를 붙였다 뗍니다. (classList.toggle)
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle.textContent = isDark ? '라이트 모드' : '다크 모드';
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

// ---------- 테마 저장/복원 ----------
function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch (error) {
    // 저장소를 쓸 수 없으면 시스템 설정을 따릅니다.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 저장에 실패해도 화면 동작에는 영향이 없습니다.
  }
}

// ---------- 이벤트 → state ----------
menuToggle.addEventListener('click', () => {
  uiState.menuOpen = !uiState.menuOpen;
  renderMenu();
});

siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    uiState.menuOpen = false;
    renderMenu();
  }
});

themeToggle.addEventListener('click', () => {
  uiState.theme = uiState.theme === 'dark' ? 'light' : 'dark';
  saveTheme(uiState.theme);
  renderTheme();
});

function handleScroll() {
  const { scrollY: y } = window;
  const scrolled = y > NAV_SCROLL_THRESHOLD;
  const showTop = y > TOP_BUTTON_THRESHOLD;
  if (scrolled !== uiState.scrolled || showTop !== uiState.showTop) {
    uiState.scrolled = scrolled;
    uiState.showTop = showTop;
    renderScroll();
  }
}
window.addEventListener('scroll', handleScroll, { passive: true });

toTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- 스크롤 등장 효과 (IntersectionObserver) ----------
function setupReveal() {
  const targets = document.querySelectorAll('.hero, .section');
  if (!('IntersectionObserver' in window)) {
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: REVEAL_THRESHOLD });

  targets.forEach((target) => {
    target.classList.add('will-reveal');
    observer.observe(target);
  });
}

// ---------- 시작 (app.js에서 호출) ----------
function initUi() {
  uiState.theme = loadTheme();
  renderTheme();
  renderMenu();
  handleScroll();
  setupReveal();
}
