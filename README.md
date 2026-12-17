# 사부작 포트폴리오 사이트

AI 올인원 과정에서 쌓아 가는 작은 걸음들을 기록하는 학습 포트폴리오 사이트입니다.
"나를 소개하는 웹페이지 처음부터 만들기" 미션 결과물이며, 라이브러리 없이 순수 HTML, CSS, JavaScript로 만들었습니다.

## 배포 주소

- 저장소: https://github.com/dcome123/1-1
- 배포 주소: https://dcome123.github.io/1-1/

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면 (라이트)](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: header, nav, main, section, article, figure, footer)
- CSS3 (CSS 변수, Flexbox, Grid `auto-fit/minmax`, 미디어 쿼리 768px / 1024px, `[data-theme="dark"]`)
- JavaScript (ES6+, `const`/`let`, `fetch`, `async/await`, `localStorage`, `IntersectionObserver`)
- 글꼴: IBM Plex Sans KR, Nanum Pen Script (Google Fonts)

## 폴더 구조

```
1-1/
├─ index.html            메인 페이지
├─ css/style.css        스타일시트
├─ js/
│  ├─ config.js          설정값 (레벨, 기준값, 저장소 이름)
│  ├─ ui.js              메뉴, 스크롤, 다크 모드, 등장 효과
│  ├─ content.js         배너, 성장 기록, 기술, 프로젝트, GitHub API
│  ├─ form.js            문의 폼 검증
│  └─ app.js             시작점 (각 파일의 초기화를 순서대로 실행)
└─ images/               캐릭터 6단계 (stage-1 ~ stage-6.webp)
```

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 헤더 | 로고 왼쪽, 메뉴 오른쪽(Flexbox). 1024px 미만에서는 메뉴가 숨겨지고 햄버거 버튼이 나타남 |
| 햄버거 메뉴 | 모바일에서 `classList.toggle('active')`로 메뉴를 열고 닫음 |
| 부드러운 스크롤 | 메뉴 링크와 맨 위로 버튼에서 부드럽게 이동 |
| 맨 위로 버튼 | 스크롤이 **300px** 을 넘으면 표시 |
| 내비게이션 배경 변경 | 스크롤이 **60px** 을 넘으면 배경과 그림자가 바뀜 |
| 다크 모드 | 토글 버튼, `data-theme` 속성과 `body`의 `dark-mode` 클래스(`classList.toggle`)를 함께 적용, `localStorage` 저장, 저장값이 없으면 `prefers-color-scheme` 사용 |
| 스크롤 등장 효과 | `IntersectionObserver`, threshold **0.2** |
| 프로필 이미지 | About 섹션에 현재 레벨의 달걀 캐릭터 표시 (얼굴 사진 대신 사용) |
| hover 효과 | 버튼, 카드, 칩에 hover + transition, 카드에 box-shadow |
| 캐릭터 레벨 | `js/config.js`의 `CODYSSEY_LEVEL` 값에 따라 배너, 프로필, 성장 기록이 바뀜 |
| 기술 선택 | 기술 이름을 누르면 해당 GitHub 주소 카드가 열림 |
| 프로젝트 탭 | 입학연수 · Lv.1 / 마리너 · Lv.2 / GitHub 저장소 |
| GitHub API | `https://api.github.com/users/dcome123/repos`에서 저장소 목록을 불러옴 |
| 저장소 숨김 | `js/config.js`의 `HIDDEN_REPOS`에 적은 저장소는 목록에서 제외 |
| 문의 폼 | 필수 입력과 이메일 형식 검사, 오류 문구는 입력창 바로 아래, 성공 메시지 표시. 연습용이라 실제 전송은 하지 않음 |

## 기준값 (threshold)

| 이름 | 값 | 역할 | 위치 |
| --- | --- | --- | --- |
| 맨 위로 버튼 표시 | 300px | 첫 화면을 벗어났을 때만 버튼을 보여 줌 | `js/config.js` `TOP_BUTTON_THRESHOLD` |
| 내비게이션 배경 변경 | 60px | 살짝만 내려도 글자가 겹쳐 보이지 않게 배경을 채움 | `js/config.js` `NAV_SCROLL_THRESHOLD` |
| 등장 효과 (IntersectionObserver) | 0.2 | 영역이 20% 보였을 때 등장 효과를 시작 | `js/config.js` `REVEAL_THRESHOLD` |

두 스크롤 기준값은 서로 역할이 다르므로 따로 두었습니다. 60px은 "헤더 모양", 300px은 "버튼 표시"에 쓰입니다.

## 반응형 브레이크포인트

모바일 퍼스트로, 기본 스타일은 모바일이고 아래 지점에서 넓은 화면용 규칙을 덧붙입니다.

| 기준 | 의도 |
| --- | --- |
| 기본 (~767px) | 한 열 배치, 햄버거 메뉴, 큰 터치 영역(44px) |
| 768px (태블릿) | 여백 확대, About 본문 2단, 문의 영역 2단, 하단 안내 4칸, 배너 캐릭터 확대 |
| 1024px (데스크톱) | 메뉴를 헤더 오른쪽에 펼쳐 보이고 햄버거 버튼 숨김, 소개 문구 2단, 큰 제목 글자 |

## 설계 설명

### 1. 시맨틱 태그를 쓴 이유와 구조 기준

- 태그 이름만으로 역할이 드러나 스크린 리더, 검색엔진, 코드를 읽는 사람이 구조를 쉽게 이해합니다.
- 구조 기준은 "이 덩어리가 페이지에서 무슨 역할인가"입니다.
  - `header`/`nav`: 로고와 메뉴 / `main`: 본문 / `section`: Hero, About, Growth, Skills, Projects, Contact
  - `article`: 프로젝트 카드(따로 떼어도 의미가 통하는 단위) / `figure`: 프로필 이미지와 설명 / `footer`: 하단 안내
- `h1`은 한 번만 쓰고 섹션 제목은 `h2`로 순서를 지켰습니다. 이동은 `a`, 동작은 `button`으로 구분했습니다.
- 접근성: 본문으로 건너뛰는 skip link, 각 섹션의 `aria-labelledby`, 입력칸과 `label for/id` 연결, 오류 문구 `role="alert"`와 `aria-describedby`, 모든 이미지의 alt, 햄버거 버튼의 `aria-expanded`.

### 2. Flexbox와 Grid를 구분해서 쓴 이유

| | Flexbox | Grid |
| --- | --- | --- |
| 축 | 한 방향(1차원) | 행과 열(2차원) |
| 크기 기준 | 내용의 크기를 기준으로 나눠 가짐 | 칸 크기를 컨테이너가 정함 |
| 이 사이트 | 헤더(로고 왼쪽, 메뉴 오른쪽), 메뉴 목록, 기술 이름 줄, 프로젝트 탭 칩 | 프로젝트 카드, 성장 기록 6칸, About 머리말, 문의 2단, 하단 안내 4칸 |

- 한 줄로 늘어놓고 남는 공간만 나누면 되는 곳은 Flexbox, 화면 폭에 따라 칸 수가 바뀌는 격자(`repeat(auto-fit, minmax(240px, 1fr))`)는 Grid를 골랐습니다.

### 3. 모바일 퍼스트로 작성한 이유

- 가장 단순한 화면(한 열)부터 스타일을 시작하고 `min-width` 미디어 쿼리로 넓은 화면에서만 덮어씁니다.
- 모바일 기기가 데스크톱용 규칙을 불필요하게 처리하지 않고, 한 줄에서 여러 칸으로 늘리는 쪽이 코드가 단순합니다.

### 4. addEventListener를 쓴 이유

- HTML(구조)과 JavaScript(동작)를 분리하기 위해 HTML에 인라인 이벤트 속성(onclick)을 쓰지 않았습니다.
- 이벤트 위임: 기술 버튼과 프로젝트 탭은 화면을 다시 그릴 때마다 새로 만들어지므로, 버튼마다 달지 않고 부모 요소에 한 번만 달고 `event.target.closest()`로 눌린 버튼을 찾습니다.
- 한 요소에 여러 핸들러를 붙일 수 있고 `removeEventListener`로 떼어 낼 수 있어 유지보수가 쉽습니다.

### 5. STATE(상태)를 분리한 이유

- 화면에 영향을 주는 값을 `uiState`, `contentState`, `formState` 객체에 모았습니다.
- 중앙 관리(값이 어디서 바뀌는지 한눈에 보임), 일관성(같은 state면 항상 같은 화면), 렌더 제어(DOM은 render 함수만 수정)를 위해서입니다.
- 이벤트 핸들러는 state만 바꾸고, 화면 갱신은 render 함수가 맡습니다. React의 "상태 → 렌더링" 흐름과 같은 발상입니다.

## 이벤트 → state → render 흐름

| 기능 | 이벤트 | state 변경 | render |
| --- | --- | --- | --- |
| 다크 모드 | 버튼 클릭 | `uiState.theme` | `renderTheme()` |
| 햄버거 메뉴 | 버튼 클릭 | `uiState.menuOpen` | `renderMenu()` |
| 스크롤 반응 | scroll | `uiState.scrolled`, `uiState.showTop` | `renderScroll()` |
| 기술 선택 | 버튼 클릭 | `contentState.skill` | `renderSkills()` |
| 프로젝트 탭 | 버튼 클릭 | `contentState.projectTab` | `renderProjectPanel()` |
| GitHub API | 탭 진입, 다시 시도 클릭 | `contentState.repos.status` (loading → success / empty / error) | `renderProjectPanel()` |
| 문의 폼 | input, submit | `formState.errors`, `formState.submitted` | `renderForm()` |

## 동작 설명

- **테마 복원 우선순위:** 1) `localStorage`에 저장된 값 → 2) 없으면 시스템 설정(`prefers-color-scheme`) → 3) 둘 다 없으면 라이트.
- **GitHub API 화면 상태:** 로딩(스피너, "로딩 중...") / 성공(저장소 카드, `map`으로 카드 생성) / 빈 목록("표시할 프로젝트가 없습니다.") / 오류("프로젝트를 불러올 수 없습니다." + 다시 시도 버튼). `async/await`와 `try/catch`로 처리하고, 응답이 정상이 아니면 오류를 던져 `catch`에서 한 번에 처리합니다.
- **폼 검증 범위:** 입력 중에는 해당 칸의 오류만 지우고(input), 제출 시에는 이름, 이메일 형식, 메시지를 한꺼번에 검사합니다(submit, `preventDefault`).
- **API 데이터 안전:** GitHub에서 받은 글자는 `innerHTML`에 넣기 전에 `escapeHtml`로 처리합니다.

## ES6+ 사용 위치

| 문법 | 예시 위치 |
| --- | --- |
| 화살표 함수 | `js/content.js` `escapeHtml`, `githubUrl`, 모든 이벤트 핸들러 |
| 템플릿 리터럴 | `js/content.js` 카드, 배너, 성장 기록 HTML 생성 |
| 구조분해 할당 | `js/content.js` `repoCardHtml`의 `{ name, description, ... } = repo` |
| `map` | GitHub 데이터를 카드 HTML로 변환 (`items.map(repoCardHtml)`) |
| `filter` | 숨길 저장소 제외 (`HIDDEN_REPOS`) |
| `forEach` | `js/ui.js` 등장 효과 대상 순회, `js/form.js` 입력칸 순회 |
| `innerHTML` | 카드 목록 렌더링 |
| `classList.add / remove / toggle` | `js/ui.js` 메뉴, 스크롤, 맨 위로 버튼 |

## CSS 변수 재사용 예시

`:root`에 색상(`--bg`, `--text`, `--accent`), 글꼴(`--font`), 간격(`--space-1` ~ `--space-6`)을 정의하고 여러 곳에서 다시 씁니다. 다크 모드는 `[data-theme="dark"]`에서 같은 이름의 변수 값만 바꿔서, 컴포넌트 스타일을 고치지 않고 전체 색이 바뀝니다.

```css
:root { --bg: #FAFAF8; --text: #2A2A28; }
[data-theme="dark"] { --bg: #1C1C1A; --text: #ECEAE4; }
body { background: var(--bg); color: var(--text); }
```

## 레벨 바꾸는 방법

`js/config.js`의 숫자 하나만 고치면 됩니다.

```js
const CODYSSEY_LEVEL = 2;
```
