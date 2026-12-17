# 사부작 포트폴리오 사이트

AI 올인원 과정에서 쌓아 가는 작은 걸음들을 기록하는 학습 포트폴리오 사이트입니다.
"나를 소개하는 웹페이지 처음부터 만들기" 미션 결과물이며, 라이브러리 없이 순수 HTML, CSS, JavaScript로 만들었습니다.

## 배포 주소

- 저장소: https://github.com/dcome123/1-1
- 배포 주소: https://dcome123.github.io/1-1/


## 사용 기술

- HTML5 (시맨틱 태그: header, nav, main, section, footer)
- CSS3 (CSS 변수, flex, grid `auto-fit/minmax`, 미디어 쿼리 768px / 1024px, `[data-theme="dark"]`)
- JavaScript (ES6+, `const`/`let`, `fetch`, `localStorage`, `IntersectionObserver`)
- 글꼴: IBM Plex Sans KR, Nanum Pen Script (Google Fonts)

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 헤더 | 로고 왼쪽, 메뉴 오른쪽(Flexbox). 1024px 미만에서는 메뉴가 숨겨지고 햄버거 버튼이 나타남 |
| 프로필 이미지 | About 섹션에 현재 레벨의 달걀 캐릭터 표시 (얼굴 사진 대신 사용) |
| hover 효과 | 버튼, 카드, 칩에 hover + transition, 카드에 box-shadow |
| 햄버거 메뉴 | 모바일에서 `classList.toggle('active')`로 메뉴를 열고 닫음 |
| 부드러운 스크롤 | 메뉴 링크와 맨 위로 버튼에서 부드럽게 이동 |
| 맨 위로 버튼 | 스크롤이 **300px** 을 넘으면 표시 |
| 내비게이션 배경 변경 | 스크롤이 **60px** 을 넘으면 배경과 그림자가 바뀜 |
| 다크 모드 | 토글 버튼, `localStorage` 저장, 저장값이 없으면 `prefers-color-scheme` 사용 |
| 스크롤 등장 효과 | `IntersectionObserver`, threshold **0.2** |
| 캐릭터 레벨 | `js/config.js`의 `CODYSSEY_LEVEL` 값에 따라 배너와 성장 기록이 바뀜 |
| 기술 선택 | 기술 이름을 누르면 해당 GitHub 주소 카드가 열림 |
| 저장소 숨김 | `js/config.js`의 `HIDDEN_REPOS`에 적은 저장소는 목록에서 제외 |
| 프로젝트 탭 | 입학연수 · Lv.1 / 마리너 · Lv.2 / GitHub 저장소 |
| GitHub API | `https://api.github.com/users/dcome123/repos` 에서 저장소 목록을 불러옴. 로딩, 성공, 오류(다시 시도 버튼), 빈 목록 상태 처리 |
| 문의 폼 | 필수 입력과 이메일 형식 검사, 오류 문구는 입력창 바로 아래, 성공 메시지 표시. 연습용이라 실제 전송은 하지 않음 |

## 기준값 (threshold)

| 이름 | 값 | 위치 |
| --- | --- | --- |
| 맨 위로 버튼 표시 | 300px | `js/config.js` `TOP_BUTTON_THRESHOLD` |
| 내비게이션 배경 변경 | 60px | `js/config.js` `NAV_SCROLL_THRESHOLD` |
| 등장 효과 (IntersectionObserver) | 0.2 | `js/config.js` `REVEAL_THRESHOLD` |

## ES6+ 사용 위치

| 문법 | 예시 위치 |
| --- | --- |
| 화살표 함수 | `js/content.js` `escapeHtml`, `githubUrl`, 모든 이벤트 핸들러 |
| 템플릿 리터럴 | `js/content.js` 카드, 배너, 성장 기록 HTML 생성 |
| 구조분해 할당 | `js/content.js` `repoCardHtml`의 `{ name, description, ... } = repo` |
| `map` | GitHub 데이터를 카드 HTML로 변환 (`items.map(repoCardHtml)`) |
| `filter` | 숨길 저장소 제외 (`HIDDEN_REPOS`) |
| `forEach` | `js/ui.js` 등장 효과 대상 순회, `js/form.js` 입력칸 순회 |
| `innerHTML` | 카드 목록 렌더링 (API 글자는 `escapeHtml`로 처리해 삽입) |
| `classList.add / remove / toggle` | `js/ui.js` 메뉴, 스크롤, 맨 위로 버튼 |

## 이벤트 → state → render 흐름

1. 다크 모드: 버튼 클릭 → `uiState.theme` 변경 → `renderTheme()`
2. 햄버거 메뉴: 버튼 클릭 → `uiState.menuOpen` 변경 → `renderMenu()`
3. 스크롤: scroll 이벤트 → `uiState.scrolled`, `uiState.showTop` 변경 → `renderScroll()`
4. 기술 선택: 버튼 클릭 → `contentState.skill` 변경 → `renderSkills()`
5. 프로젝트 탭: 버튼 클릭 → `contentState.projectTab` 변경 → `renderProjectPanel()`
6. 문의 폼: 입력, 제출 → `formState.errors` 변경 → `renderForm()`

## 폴더 구조

```
sabujak-site/
├─ index.html
├─ css/style.css
├─ js/
│  ├─ config.js    설정값 (레벨, 기준값)
│  ├─ ui.js        메뉴, 스크롤, 다크 모드, 등장 효과
│  ├─ content.js   배너, 성장 기록, 기술, 프로젝트, GitHub API
│  └─ form.js      문의 폼 검증
└─ images/         캐릭터 6단계 (stage-1 ~ stage-6.webp)
```

## 레벨 바꾸는 방법

`js/config.js`의 숫자 하나만 고치면 됩니다.

```js
const CODYSSEY_LEVEL = 2;
```

## 스크린샷

`screenshots/` 폴더에 배포 후 찍은 화면을 넣고 아래에 연결하세요.

- 데스크톱: `screenshots/desktop.png`
- 모바일: `screenshots/mobile.png`
- 다크 모드: `screenshots/dark.png`
