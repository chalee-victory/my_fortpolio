# 나를 소개하는 포트폴리오 웹사이트 (올인원 1번 과제)

외부 라이브러리 없이 **순수 HTML · CSS · JavaScript** 만으로 만든 반응형 포트폴리오입니다.
"사용자 이벤트 → 상태 변경 → 화면 변화"가 이어지는 웹의 기본 동작 원리를 직접 구현했습니다.

| 항목 | 주소 |
|---|---|
| 배포 사이트 (GitHub Pages) | https://chalee-victory.github.io/my_fortpolio/ |
| GitHub 저장소 | https://github.com/chalee-victory/my_fortpolio |

---

## 1. 사용 기술

| 구분 | 내용 |
|---|---|
| 언어 | HTML5, CSS3, JavaScript (ES6+) |
| 외부 라이브러리 | 사용하지 않음 (웹 폰트 Noto Sans KR만 Google Fonts에서 사용, 과제에서 허용) |
| API | GitHub REST API `https://api.github.com/users/chalee-victory/repos`, Formspree(문의 폼 메일 전송) |
| 개발 환경 | VS Code + Live Server, Microsoft Edge / Chrome 개발자 도구 |
| 버전 관리 · 배포 | Git, GitHub, GitHub Pages |

## 2. 폴더 구조

```
My_FortPolio/
├── index.html        메인 페이지 (시맨틱 마크업)
├── css/
│   └── style.css     모든 스타일 (CSS 변수, Flexbox, Grid, 반응형, 다크 모드)
├── js/
│   └── app.js        모든 동작 (이벤트, 상태, GitHub API)
├── images/
│   ├── profile.jpg   프로필 사진 (원본 7.6MB PNG를 53KB JPG로 줄여 사용)
│   ├── santa-sleigh.webp, red-nose-reindeer.svg   Hero 크리스마스 장식
│   └── screenshots/  README용 화면 사진
└── README.md
```
`index.html`의 `head`에서 `css/style.css`를 `link`로, `js/app.js`를 **`defer`** 를 붙인 `script`로 연결했습니다.

## 3. 기능 목록

| 기능 | 설명 | 기준값 |
|---|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 768px(태블릿) · 1024px(데스크톱) 두 단계 | 768px, 1024px |
| ☰ 햄버거 메뉴 | 모바일에서 버튼으로 메뉴 열기/닫기, 메뉴 링크를 누르면 자동으로 닫힘 | 768px 미만 |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 (`scroll-behavior: smooth`) | |
| 네비게이션 배경 변경 | 스크롤하면 메뉴줄 배경색과 그림자가 바뀜 | **60px** |
| 맨 위로 버튼 | 스크롤하면 오른쪽 아래에 ↑ 버튼이 나타나고, 누르면 맨 위로 | **300px** |
| 스크롤 등장 애니메이션 | 섹션이 화면에 들어오면 아래에서 떠오르며 나타남 (IntersectionObserver). 휴대폰에서 화면보다 훨씬 긴 섹션(Projects)은 섹션의 20%가 한 번에 보일 수 없어, "화면 높이의 20%"만큼 보여도 나타나도록 보완 | **threshold 0.2** |
| 🌙 다크 모드 | 버튼으로 전환, `localStorage`에 저장해 새로고침 후에도 유지. 저장값이 없으면 시스템 설정을 따름(보너스) | |
| 폼 유효성 검사 | 빈 칸, 이메일 형식, 메시지 10자 이상 검사. 에러 문구는 입력칸 바로 아래 | |
| 📮 메일 실제 전송 (보너스) | 검사를 통과하면 `fetch`로 Formspree에 보내 실제 이메일로 도착. 보내는 중 / 성공 / 실패 문구와 버튼 잠금. 폼 ID가 비어 있으면 데모 모드 | |
| GitHub 프로젝트 카드 | API로 저장소 목록을 불러와 카드로 표시. 로딩/성공/에러(+다시 시도)/빈 상태 | |
| 언어별 필터 (보너스) | 언어 버튼을 누르면 해당 언어 저장소만 표시 (`filter`) | |

---

## 4. 과제 목표에 대한 답변

### Q1. HTML에서 시맨틱 태그를 왜 사용하나요? 어떤 기준으로 구조를 설계했나요?

**왜:** `div`는 "상자"라는 뜻밖에 없지만, 시맨틱 태그는 **"이 부분이 무슨 역할인지"** 를 알려 줍니다.
그래서 (1) 코드를 읽는 사람이 구조를 바로 이해하고, (2) 화면 읽기 프로그램이 "메뉴", "본문"으로 건너뛸 수 있고, (3) 검색 엔진이 중요한 내용을 구분할 수 있습니다.

**설계 기준:**

| 태그 | 사용 위치 | 이유 |
|---|---|---|
| `header` | 페이지 맨 위 | 페이지의 머리 영역. 본론이 아니라서 `main` 밖에 둠 |
| `nav` | 메뉴 4개 | 사이트의 **주요 길 안내**. 링크라고 모두 넣지 않고 주요 메뉴만 묶음 |
| `main` | 본문 전체 | 이 페이지의 핵심 내용. 한 페이지에 하나만 |
| `section` | Hero, About, Skills, Projects, Contact | 각각 제목이 붙는 **큰 주제 칸** |
| `article` | Skills 카드, Projects 카드 | 떼어 내도 혼자 의미가 통하는 **독립된 카드** |
| `footer` | 페이지 맨 아래 | 저작권과 외부 링크 |
| `div` | 버튼 묶음, 카드 묶음 | 의미 없이 **배치만을 위한 상자**일 때만 사용 |

- **`a` 와 `button` 구분:** 어딘가로 **이동하면 `a`** (메뉴, Hero 버튼, GitHub 링크), 그 자리에서 **동작하면 `button`** (🌙 다크 모드, ☰ 메뉴, ↑ 맨 위로, 다시 시도).
- 로고도 링크지만 **사이트의 간판**이라 `nav` 밖에 두었고, 🌙 ☰ 버튼은 이동이 아니라 동작이라 `nav`와 형제로 두었습니다.
- 메뉴 `href="#about"` ↔ 섹션 `id="about"` 이 짝을 이루며, id는 대소문자를 구분하므로 모두 소문자로 통일했습니다.
- 폼은 `label for="email"` ↔ `input id="email"` 로 연결해 글자를 눌러도 입력칸이 선택됩니다.
- 이미지는 의미 있는 `alt`, 기호만 있는 버튼(🌙 ☰ ↑)은 `aria-label` 로 기능을 설명했습니다.

### Q2. Flexbox와 Grid의 차이는 무엇이고, 언제 각각을 선택하나요?

| | Flexbox | Grid |
|---|---|---|
| 방향 | **한 줄(1차원)**: 가로 또는 세로 한 방향 | **바둑판(2차원)**: 가로와 세로를 동시에 |
| 생각 방식 | "내용물을 한 줄로 늘어놓고 간격 맞추기" | "칸을 먼저 그려 놓고 내용물을 칸에 넣기" |
| 이 사이트에서 | 메뉴줄(로고 왼쪽, 메뉴 오른쪽), 메뉴 4개, Hero 버튼 2개, 필터 버튼, Footer 링크 | Skills 카드, **Projects 카드**, 넓은 화면의 About(사진 + 글 2단) |

- **메뉴줄 (Flexbox):** `header { display: flex; align-items: center; }` 로 한 줄에 놓고, 로고에 `margin-right: auto` 를 주어 남는 공간을 로고 오른쪽에 몰아 메뉴를 오른쪽으로 밀었습니다.
- **카드 (Grid):** `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` 하나로 화면 폭에 맞춰 한 줄 카드 수가 저절로 1개 → 2개 → 3개로 바뀝니다. 미디어 쿼리 없이도 반응형이 됩니다.
- **선택 기준:** 한 방향으로 줄 세우기면 Flexbox, 행과 열을 함께 맞춰야 하는 목록이면 Grid.

### Q3. `querySelector`로 DOM을 선택하고 `addEventListener`로 이벤트를 연결하는 흐름은?

전등 스위치에 비유하면 **① 스위치와 전등을 찾고 → ② 스위치를 누르면 할 일을 연결하고 → ③ 할 일에서 전등 상태를 바꾸는** 3단계입니다. 햄버거 메뉴가 그대로 이 모양입니다.

```js
// ① 찾기: CSS 선택자와 같은 글자로 요소를 찾아 변수에 담기
const hamburger = document.querySelector('#hamburger');
const nav = document.querySelector('nav');

// ② 사건 연결: 버튼을 '클릭'하면 { } 안을 실행
hamburger.addEventListener('click', () => {
  // ③ 상태 바꾸기: active 이름표가 없으면 붙이고, 있으면 떼기
  nav.classList.toggle('active');
});
```
- 여러 개를 한꺼번에 찾을 때는 `querySelectorAll` + `forEach` (메뉴 링크 4개, 섹션 5개).
- HTML에 `onclick` 을 쓰지 않고 모두 `addEventListener` 로 연결했습니다.
- 다룬 이벤트: `click`, `scroll`, `submit`, `input`.
- **역할 분담:** JS는 class나 속성(이름표)만 바꾸고, 보이는 모양은 CSS가 정합니다. (`nav.active { display: block; }`)

### Q4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)는 왜 필요하고 어떻게 썼나요?

| 문법 | 왜 필요한가 | 사용한 곳 |
|---|---|---|
| **화살표 함수** `() => {}` | 짧은 "할 일 묶음"을 간단히 씀. 이벤트 처리기와 배열 메서드에 넘기는 함수에 알맞음 | 모든 `addEventListener`, `map`, `filter`, `forEach` 안 |
| **구조분해 할당** `{ name, language } = repo` | 객체에서 필요한 값만 이름 그대로 꺼냄. `repo.name`, `repo.language`... 반복을 줄임 | 카드 만들기 `({ name, description, html_url, ... })`, 상태 읽기 `const { status, repos } = projectState`, 센서 `({ isIntersecting, target })` |
| **`map`** | 배열의 각 항목을 **다른 모양으로 바꾼 새 배열** | GitHub 저장소 데이터 → 카드 HTML 문자열 |
| **`filter`** | **조건에 맞는 것만** 남긴 새 배열 | fork 저장소 빼기, 언어 필터 (예: Python만) |
| **`forEach`** | 배열을 **하나씩 돌며 같은 일** | 섹션마다 센서 등록, 입력칸마다 `input` 이벤트 연결 |
| **템플릿 리터럴** `` `${값}` `` | 문자열 안에 변수를 끼워 HTML을 만들기 | 카드 HTML, 상태 메시지, 성공 메시지 |

```js
// 저장소 하나 → 카드 HTML (구조분해 할당 + 템플릿 리터럴)
const createProjectCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card project-card">
    <h3><a href="${html_url}">${name}</a></h3> ...
  </article>`;

// 언어 필터(filter) → 카드로 변환(map) → 한 덩어리로 합쳐 화면에 넣기
const visibleRepos = repos.filter(({ language }) => language === 'Python');
projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
```
> 저장소 설명처럼 외부에서 온 글자는 `innerHTML` 에 넣기 전에 `escapeHTML` 로 `<`, `>` 등을 바꿔, 글자가 HTML 태그로 해석되지 않게 했습니다(보안).

### Q5. `fetch`와 `async/await`로 데이터를 가져오고, 로딩/성공/실패 상태를 어떻게 표현했나요?

`fetch`는 **주문서를 넣고 음식을 기다리는 것**과 같습니다. 응답이 오기 전까지 기다려야 하므로 `async` 함수 안에서 `await` 로 "도착할 때까지 기다려"라고 씁니다. 기다리는 동안에도 페이지의 다른 기능은 멈추지 않습니다.

```js
const loadProjects = async () => {
  setProjectState({ status: 'loading' });                 // ① 로딩 상태
  try {
    const response = await fetch(API_URL);                // ② 요청하고 응답 기다리기
    if (response.status === 403) throw new Error('요청 한도(시간당 60회) 초과');
    if (!response.ok) throw new Error(`서버 오류 (${response.status})`);
    const data = await response.json();                   // ③ 응답을 JS 데이터로
    const repos = data.filter(({ fork }) => !fork);
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: error.message });  // ④ 실패
  }
};
```

| 상태 | 화면 |
|---|---|
| `loading` | 회전하는 스피너 + "로딩 중..." |
| `success` | 언어 필터 버튼 + 저장소 카드 Grid |
| `error` | "프로젝트를 불러올 수 없습니다." + 원인(요청 한도 초과 / 인터넷 연결 / 서버 오류) + **[다시 시도]** 버튼 |
| `empty` | "표시할 프로젝트가 없습니다." |

- `fetch`는 404, 403 같은 응답에도 실패로 끝나지 않으므로 **`response.ok`를 직접 확인**해서 `throw` 합니다.
- 인증 없이 호출하면 **시간당 60회 제한**이 있어, 초과 시 오는 **403 응답**을 따로 안내합니다.
- 인터넷이 끊겨 `fetch` 자체가 실패하면(`TypeError`) "인터넷 연결을 확인해 주세요"를 보여 줍니다.
- [다시 시도] 버튼은 매번 새로 그려지므로, 바깥 상자에 한 번만 이벤트를 연결하는 **이벤트 위임**을 사용했습니다.

### Q6. "하나의 기능"을 만들 때 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 연결되나요?

모든 기능이 같은 3박자로 움직입니다. **상태를 먼저 바꾸고, 화면은 상태를 보고 그린다**는 점이 React의 `setState → render` 흐름과 같습니다.

| # | 이벤트 (사건) | 상태 (무엇이 바뀌나) | DOM 업데이트 (화면) |
|---|---|---|---|
| 1 | 🌙 버튼 `click` | `html`의 `data-theme` 속성 + `localStorage.theme` | CSS 변수가 어두운 값으로 바뀌어 **전체 색 변경**, 아이콘 🌙 ↔ ☀️ |
| 2 | 페이지 열림 / [다시 시도] `click` | `projectState.status`: loading → success / error / empty | `renderProjects()` 가 스피너, 카드, 에러, 빈 상태 중 하나를 그림 |
| 3 | 입력칸 `input`, 폼 `submit` | 칸마다 "올바름 / 에러 문구" | 에러 문구 `textContent` 표시·숨김, 빨간 테두리 `invalid` 클래스 |
| 4 | 언어 필터 `click` (보너스) | `projectState.filter` | 해당 언어 카드만 다시 그림 |
| 5 | ☰ `click` | `nav`의 `active` 클래스 | 메뉴 보이기·숨기기, 아이콘 ☰ ↔ ✕ |
| 6 | 창 `scroll` | `scrollY` 값 기준 `scrolled`, `show` 클래스 | 메뉴줄 배경(60px), 맨 위로 버튼(300px) |

Projects는 상태를 한 객체에 모으고, **상태를 바꾸는 함수가 항상 다시 그리기까지 호출**하도록 했습니다.
```js
const projectState = { status: 'loading', repos: [], filter: '전체', errorMessage: '' };

const setProjectState = (changes) => {
  Object.assign(projectState, changes);   // 상태 변경
  renderProjects();                        // 상태를 보고 화면 다시 그리기
};
```

---

## 5. CSS 설계

| 기능 | 사용한 방법 | 이유 |
|---|---|---|
| 색 · 글꼴 · 간격 관리 | CSS 변수 (`:root`의 `--color-*`, `--font-main`, `--space-*`) | 한곳에서 바꾸고, 다크 모드에서 변수만 덮어쓰기 |
| 다크 모드 | `[data-theme="dark"]` 에서 같은 변수를 어두운 값으로 | html 태그에 속성 하나만 붙이면 전체 색이 바뀜 |
| 본문 가운데 정렬 | `max-width: 1000px` + `margin: 0 auto` | 넓은 화면에서 글이 너무 퍼지지 않게 |
| 메뉴줄 | Flexbox + `position: sticky` | 로고 왼쪽 · 메뉴 오른쪽, 스크롤해도 위에 붙어 있음 |
| 카드 | Grid `repeat(auto-fit, minmax(...))` | 화면 폭에 따라 카드 수가 저절로 바뀜 |
| 반응형 | **모바일 퍼스트**: 기본은 휴대폰, `@media (min-width: 768px)`, `(min-width: 1024px)` 로 덧붙이기 | 작은 화면부터 설계하고 넓어질 때 규칙 추가 |
| 시각 효과 | 버튼 · 카드 `:hover` + `transition`, 카드 `box-shadow` | 누를 수 있다는 것을 보여 주고 부드럽게 반응 |
| 원형 사진 | `object-fit: cover` + `border-radius: 50%` | 세로 사진을 찌그러뜨리지 않고 원으로 |
| 접근성 | `prefers-reduced-motion` 이면 애니메이션 끄기, 입력칸 `:focus` 표시 | 움직임에 민감한 사용자 배려 |

---

## 6. 스크린샷

> 실제 화면을 찍은 사진입니다. 상태 처리(로딩·에러·빈 상태) 3장은 일부러 그 상황을 만들어 찍었습니다.

### 데스크톱 (라이트 / 다크 모드)

| 라이트 모드 | 다크 모드 |
|---|---|
| <img src="images/screenshots/desktop.webp" alt="데스크톱 첫 화면: 산타 썰매와 사슴 장식, 저는 AI CHALEE 입니다"> | <img src="images/screenshots/dark.webp" alt="다크 모드 첫 화면"> |

### 모바일 (메뉴 닫힘 / 열림)

| 모바일 화면 | ☰ 메뉴 열림 |
|---|---|
| <img src="images/screenshots/mobile.webp" alt="모바일 화면: About 사진과 아래에서 위로 흐르는 시"> | <img src="images/screenshots/mobile-menu.webp" alt="모바일에서 햄버거 메뉴를 연 화면"> |

### Projects (GitHub API 카드)

<img src="images/screenshots/projects.webp" alt="GitHub API로 불러온 저장소 카드와 언어 필터 버튼">

### 상태 처리: 로딩 / 에러 / 빈 상태

| 로딩 중 | 에러 + 다시 시도 | 빈 상태 |
|---|---|---|
| <img src="images/screenshots/state-loading.webp" alt="로딩 중 스피너"> | <img src="images/screenshots/state-error.webp" alt="프로젝트를 불러올 수 없습니다 메시지와 다시 시도 버튼"> | <img src="images/screenshots/state-empty.webp" alt="표시할 프로젝트가 없습니다 메시지"> |

### 폼 유효성 검사 (빈 칸으로 Send를 눌렀을 때)

<img src="images/screenshots/form-error.webp" alt="이름, 이메일, 메시지 칸 아래에 빨간 에러 문구가 표시된 화면">

---

## 7. 작업 과정

| 날짜 | 작업 |
|---|---|
| 2026-12-10 | 과제 분석, 화면 설계도(와이어프레임) 작성, HTML 뼈대 (header / main / section 5개 / footer) |
| 2026-12-11 | Git 저장소 시작, `.gitignore` 작성, 첫 커밋, GitHub 연결 |
| 2026-12-14 | HTML 마무리 (About, Footer, CSS/JS 연결), CSS 시작 (원형 사진, 가운데 정렬, Flexbox 메뉴줄, 변수, 버튼, Skills Grid, 모바일 퍼스트 768px) |
| 2026-12-15 | 1024px 제목 크게, 카드 hover, 다크 모드 색 변수 |
| 2026-12-16 | Footer 가운데, Contact 폼 꾸미기, 첫 JavaScript: ☰ 햄버거 메뉴 |
| 2026-12-17 | 🌙 다크 모드 버튼 + `localStorage`로 새로고침 후에도 유지 |
| 2026-12-18 | 스크롤 3종 (부드러운 이동, 60px 메뉴줄, 300px 맨 위로) 직접 작성. 이후 AI(Claude)와 함께 등장 애니메이션, 폼 검증, GitHub API 카드와 상태 처리, 언어 필터, 디자인 다듬기, 배포 마무리 |
| 2026-12-18 | 크리스마스 장식(썰매, 빨간 코 사슴), 이름을 AI CHALEE로 통일, Formspree 메일 전송(보너스) |

**작업 방식:** 12/10 ~ 12/18 오전까지는 HTML 구조, CSS, 햄버거 · 다크 모드 · 스크롤 기능을 개념을 배우며 직접 작성했고, 남은 기능은 AI의 도움을 받아 완성한 뒤 위의 질문들에 답할 수 있도록 코드를 읽고 정리했습니다.
