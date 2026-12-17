// 설정값 모음 (다른 스크립트보다 먼저 불러옵니다)

// 코디세이 레벨은 저장소 개수와 상관없이 직접 바꾸는 값입니다. 레벨이 오르면 이 숫자만 고치면 됩니다.
const CODYSSEY_LEVEL = 2;

// 레벨 이름 (아직 이름을 모르는 레벨은 비워 둡니다)
const LEVEL_INFO = {
  1: { name: '루키 마리너', note: '입학연수과정' },
  2: { name: '마리너', note: '' }
};
const MAX_LEVEL = 6;

// 캐릭터 단계 이름 (이미지 alt 설명에 사용)
const STAGE_NAMES = { 1: '알', 2: '깨어나요', 3: '쑥쑥 성장', 4: '반숙', 5: '달콤한 휴식', 6: '완성' };

// GitHub
const GITHUB_USER = 'dcome123';
const GITHUB_REPOS_URL = 'https://api.github.com/users/' + GITHUB_USER + '/repos';

// 이 사이트의 저장소 이름
const SITE_REPO = '1-1';

// GitHub 저장소 목록에서 숨길 저장소
const HIDDEN_REPOS = ['codyssey', 'game', 'onggi_live'];

// 스크롤 기준값 (px) / 등장 효과 기준값 (비율)
const NAV_SCROLL_THRESHOLD = 60;
const TOP_BUTTON_THRESHOLD = 300;
const REVEAL_THRESHOLD = 0.2;

// 저장 키
const THEME_STORAGE_KEY = 'sabujak-theme';
