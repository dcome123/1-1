// 내용 영역: 캐릭터 배너, 프로필, 성장 기록, 기술 선택, 프로젝트 탭, GitHub API
// 흐름: 이벤트 → state 변경 → render

// ---------- 데이터 ----------
// 저장소 이름을 바꾸려면 repo 값만 고치면 됩니다. 비어 있으면 GitHub 프로필로 연결됩니다.
const SKILLS = [
  { id: 'HTML', label: 'HTML', text: '이 사이트의 뼈대를 직접 작성했습니다.', repo: SITE_REPO },
  { id: 'CSS', label: 'CSS', text: '변수와 그리드로 이 사이트의 모양과 다크 모드를 직접 만들었습니다.', repo: SITE_REPO },
  { id: 'JavaScript', label: 'JavaScript', text: '메뉴, 다크 모드, 폼 검증, GitHub 연동을 직접 구현했습니다.', repo: SITE_REPO },
  { id: 'Git', label: 'Git · GitHub', text: '작업 기록을 커밋으로 남기고 저장소로 관리합니다.', repo: '' }
];

const PROJECT_TABS = [
  { id: 'entry', label: '입학연수 · Lv.1' },
  { id: 'mariner', label: '마리너 · Lv.2' },
  { id: 'github', label: 'GitHub 저장소' }
];

const PROJECT_CARDS = {
  entry: [
    { step: '1단계', title: '나만의 작업실 만들기', text: '개발 워크스테이션을 직접 구축했습니다.', meta: '터미널 · Docker · Git', repo: 'E-1-1' },
    { step: '2단계', title: '나만의 퀴즈 게임', text: '터미널에서 퀴즈를 풀고, 추가하고, 최고 점수를 확인하는 Python 콘솔 게임.', meta: 'Python', repo: 'E1-2' },
    { step: '3단계', title: 'Mini NPU 시뮬레이터', text: '곱하고 더하는 MAC 연산만으로 십자가와 X 모양을 구별하는 콘솔 프로그램.', meta: 'Python', repo: 'E1-3' }
  ],
  mariner: [
    { step: 'LV.2 · 마리너', title: '사부작 포트폴리오 사이트', text: '지금 보고 있는 이 페이지입니다. 순수 HTML, CSS, JavaScript로 처음부터 만들었습니다.', meta: 'HTML · CSS · JavaScript', repo: SITE_REPO }
  ]
};

// ---------- state ----------
// 화면 내용에 영향을 주는 값(레벨, 선택한 기술, 선택한 탭, API 상태)을 한 객체에 모읍니다.
// 이벤트 핸들러는 이 값만 바꾸고, 화면은 render 함수가 이 값을 읽어 다시 그립니다.
const contentState = {
  level: CODYSSEY_LEVEL,
  skill: SKILLS[0].id,
  projectTab: PROJECT_TABS[0].id,
  repos: { status: 'idle', items: [], message: '' } // idle | loading | success | empty | error
};

// ---------- 도우미 ----------
// API에서 받은 글자를 innerHTML에 넣기 전에 반드시 이스케이프합니다.
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (ch) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
));

const githubUrl = (repo) => `https://github.com/${GITHUB_USER}${repo ? `/${repo}` : ''}`;
const githubLabel = (repo) => `github.com/${GITHUB_USER}${repo ? `/${repo}` : ''}`;

const levelName = (level) => {
  const { name } = LEVEL_INFO[level] || {};
  return name ? `Lv.${level} ${name}` : `Lv.${level}`;
};

const stageAlt = (level, prefix = '') => `${prefix}Lv.${level} 달걀 캐릭터, ${STAGE_NAMES[level]} 단계`;

const linkHtml = (href, text) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(text)}</a>`;

const formatDate = (isoString) => {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}.${mm}.${dd}`;
};

// ---------- render: 배너 / 프로필 / 성장 기록 / 푸터 ----------
function renderBanner() {
  const { level } = contentState;
  const figures = [-1, 0, 1].map((offset) => {
    const target = level + offset;
    if (target < 1 || target > MAX_LEVEL) {
      return '<span class="banner-slot"></span>';
    }
    const prefix = offset === 0 ? '현재 단계, ' : (offset < 0 ? '이전 단계, ' : '다음 단계, ');
    return `
      <figure class="banner-fig${offset === 0 ? ' current' : ''}">
        <img src="images/stage-${target}.webp" width="240" height="240" alt="${stageAlt(target, prefix)}">
      </figure>`;
  });
  document.querySelector('#banner-figures').innerHTML = figures.join('');

  const { name } = LEVEL_INFO[level] || {};
  document.querySelector('#banner-caption-text').textContent = `LV.${level}${name ? ` · ${name}` : ''} · 현재 레벨`;
}

function renderProfile() {
  const { level } = contentState;
  const image = document.querySelector('#profile-img');
  image.src = `images/stage-${level}.webp`;
  image.alt = `사부작의 프로필 이미지, ${stageAlt(level)}`;
  document.querySelector('#profile-caption').textContent = `사부작 · ${levelName(level)}`;
}

function renderLevels() {
  const levels = Array.from({ length: MAX_LEVEL }, (_, index) => index + 1);
  const html = levels.map((n) => {
    const { note = '' } = LEVEL_INFO[n] || {};
    const isCurrent = n === contentState.level;
    const label = isCurrent ? '현재 레벨' : note;
    return `
      <li class="${isCurrent ? 'current' : ''}"${isCurrent ? ' aria-current="true"' : ''}>
        <img src="images/stage-${n}.webp" width="96" height="96" alt="${stageAlt(n)}">
        <b>${levelName(n)}</b>
        ${label ? `<span>${label}</span>` : ''}
      </li>`;
  });
  document.querySelector('#level-list').innerHTML = html.join('');
}

function renderFooterLevel() {
  document.querySelector('#info-level').textContent = levelName(contentState.level);
}

// ---------- render: 기술 ----------
function renderSkills() {
  const { skill: selected } = contentState;
  document.querySelector('#skill-list').innerHTML = SKILLS.map(({ id, label }) => `
    <li><button type="button" class="${id === selected ? 'on' : ''}" data-skill="${id}" aria-pressed="${id === selected}">${label}</button></li>`
  ).join('');

  const { text, repo } = SKILLS.find(({ id }) => id === selected);
  document.querySelector('#skill-panel').innerHTML = `
    <p>${escapeHtml(text)}</p>
    ${linkHtml(githubUrl(repo), `${githubLabel(repo)} ↗`)}`;
}

// ---------- render: 프로젝트 ----------
function renderProjectTabs() {
  const { projectTab } = contentState;
  document.querySelector('#project-tabs').innerHTML = PROJECT_TABS.map(({ id, label }) => `
    <li><button type="button" class="chip${id === projectTab ? ' on' : ''}" data-tab="${id}" aria-pressed="${id === projectTab}">${label}</button></li>`
  ).join('');
}

const projectCardHtml = ({ step, title, text, meta, repo }) => `
  <article class="card">
    <p class="step">${escapeHtml(step)}</p>
    <h3>${escapeHtml(title)}</h3>
    <p class="desc">${escapeHtml(text)}</p>
    <p class="meta">${escapeHtml(meta)}</p>
    ${linkHtml(githubUrl(repo), 'GitHub ↗')}
  </article>`;

const repoCardHtml = (repo) => {
  const { name, description, language, fork, html_url: url, updated_at: updatedAt } = repo;
  const updated = formatDate(updatedAt);
  const meta = [language, updated && `${updated} 업데이트`].filter(Boolean).join(' · ');
  return `
  <article class="card">
    <p class="step">${fork ? 'FORK' : 'REPOSITORY'}</p>
    <h3>${escapeHtml(name)}</h3>
    <p class="desc">${escapeHtml(description || '설명이 없는 저장소입니다.')}</p>
    <p class="meta">${escapeHtml(meta) || '&nbsp;'}</p>
    ${linkHtml(url, 'GitHub ↗')}
  </article>`;
};

function renderProjectPanel() {
  const panel = document.querySelector('#project-panel');
  const { projectTab, repos } = contentState;

  if (projectTab !== 'github') {
    panel.innerHTML = `<div class="card-grid">${PROJECT_CARDS[projectTab].map(projectCardHtml).join('')}</div>`;
    return;
  }

  const { status, items, message } = repos;
  if (status === 'idle' || status === 'loading') {
    panel.innerHTML = '<p class="panel-note"><span class="spinner" aria-hidden="true"></span>로딩 중...</p>';
  } else if (status === 'error') {
    panel.innerHTML = `
      <div class="panel-note">
        <p>${escapeHtml(message)}</p>
        <button type="button" class="retry" data-action="retry">다시 시도</button>
      </div>`;
  } else if (status === 'empty') {
    panel.innerHTML = '<p class="panel-note">표시할 프로젝트가 없습니다.</p>';
  } else {
    panel.innerHTML = `<div class="card-grid">${items.map(repoCardHtml).join('')}</div>`;
  }
}

// ---------- GitHub API ----------
// 흐름: loading 상태로 바꾸고 그리기 → fetch → 성공이면 success/empty, 실패면 error로 바꾸고 다시 그리기
// 응답이 정상(200번대)이 아니면 직접 오류를 던져 catch에서 한곳으로 처리합니다.
async function loadRepos() {
  contentState.repos = { status: 'loading', items: [], message: '' };
  renderProjectPanel();
  try {
    const response = await fetch(`${GITHUB_REPOS_URL}?sort=updated&per_page=30`);
    if (!response.ok) {
      throw new Error(`GitHub 응답 오류 (${response.status})`);
    }
    const data = await response.json();
    // filter: 숨길 저장소를 뺀 배열 / map(repoCardHtml): 저장소 데이터를 카드 HTML 문자열로 변환(render에서)
    const items = (Array.isArray(data) ? data : []).filter(({ name }) => !HIDDEN_REPOS.includes(name));
    contentState.repos = { status: items.length ? 'success' : 'empty', items, message: '' };
  } catch (error) {
    contentState.repos = { status: 'error', items: [], message: '프로젝트를 불러올 수 없습니다.' };
  }
  renderProjectPanel();
}

// ---------- 이벤트 → state ----------
// addEventListener를 쓴 이유
// - HTML(구조)과 JS(동작)를 분리합니다. HTML에 인라인 이벤트 속성을 쓰면 HTML 곳곳에 코드가 섞입니다.
// - 이벤트 위임: 버튼이 render 때마다 다시 만들어지므로 버튼마다 달지 않고 부모(ul)에 한 번만 답니다.
//   event.target.closest()로 눌린 버튼을 찾으면 버튼이 늘거나 바뀌어도 코드를 고치지 않아도 됩니다.
// - 한 요소에 여러 핸들러를 붙일 수 있고, removeEventListener로 떼어 낼 수도 있어 유지보수가 쉽습니다.
document.querySelector('#skill-list').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-skill]');
  if (!button) {
    return;
  }
  contentState.skill = button.dataset.skill;
  renderSkills();
});

document.querySelector('#project-tabs').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-tab]');
  if (!button) {
    return;
  }
  contentState.projectTab = button.dataset.tab;
  renderProjectTabs();
  renderProjectPanel();
  if (contentState.projectTab === 'github' && contentState.repos.status === 'idle') {
    loadRepos();
  }
});

document.querySelector('#project-panel').addEventListener('click', (event) => {
  if (event.target.closest('button[data-action="retry"]')) {
    loadRepos();
  }
});

// ---------- 시작 (app.js에서 호출) ----------
function initContent() {
  renderBanner();
  renderProfile();
  renderLevels();
  renderFooterLevel();
  renderSkills();
  renderProjectTabs();
  renderProjectPanel();
}
