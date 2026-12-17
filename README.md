# 이창훈 | 포트폴리오

> 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
> "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 합니다.

- **배포 URL**: _(GitHub Pages 배포 후 추가 예정)_
- **저장소**: https://github.com/chalee-victory/my_fortpolio

---

## 1. 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 (시맨틱 태그) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리) |
| 동작 | JavaScript (ES6+, DOM, 이벤트, fetch, async/await) _(작성 예정)_ |
| 외부 API | GitHub REST API _(연동 예정)_ |
| 개발 환경 | VS Code + Live Server, Git / GitHub |
| 배포 | GitHub Pages _(예정)_ |

---

## 2. 폴더 구조

```
My_FortPolio/
├─ index.html      메인 페이지 (구조)
├─ css/
│  └─ style.css    스타일 (모양)
├─ js/
│  └─ app.js       동작 (기능)
└─ images/
   └─ profile.jpg  프로필 이미지 (480px, 약 50KB로 최적화)
```

HTML, CSS, JS를 파일로 분리해서 **구조 / 모양 / 동작**의 역할을 나눴습니다.

---

## 3. HTML 구조 설계 기준 (시맨틱 마크업)

### 3-1. 전체 구조

```
body
 ├ header    머리: 로고 + 주요 메뉴 + 기능 버튼
 ├ main      본론 (페이지에 하나)
 │  ├ section#hero      첫 인사, CTA 버튼
 │  ├ section#about     자기소개, 프로필 사진
 │  ├ section#skills    기술 스택 (article 카드 4장)
 │  ├ section#projects  GitHub 저장소 카드 (JS로 채움)
 │  └ section#contact   문의 폼
 └ footer    발: 저작권, 소셜 링크
```

### 3-2. 태그를 고른 기준

| 태그 | 사용한 곳 | 고른 이유 |
|---|---|---|
| `header` | 페이지 맨 위 | 페이지의 머리 영역. 본론이 아니므로 `main` 밖에 둠 |
| `nav` | 메뉴 4개 | 사이트의 **주요 길 안내(목차)**. 링크라고 해서 모두 nav에 넣지 않고, 주요 메뉴만 묶음 |
| `main` | 본문 전체 | 이 페이지의 핵심 내용. 페이지에 하나만 사용 |
| `section` | Hero, About, Skills, Projects, Contact | 각각 제목(`h1`/`h2`)이 붙는 **큰 주제 칸** |
| `article` | Skills 카드 | 떼어 내도 혼자 의미가 통하는 **독립된 카드** |
| `footer` | 페이지 맨 아래 | 저작권과 외부 링크. 본론이 아니므로 `main` 밖에 둠 |
| `div` | 버튼 묶음, 카드 묶음 | 의미 없이 **배치만을 위한 상자**일 때만 사용 |

### 3-3. 링크(`a`)와 버튼(`button`)의 구분

- **이동하면 `a`**: 메뉴, 로고, Hero의 View Projects / Contact, Footer의 GitHub
- **그 자리에서 동작하면 `button`**: 🌙 다크 모드 전환, ☰ 햄버거 메뉴
- 로고도 링크지만 **사이트의 간판** 역할이라 `nav` 밖에 둠
- 버튼은 이동이 아니라 동작이므로 `nav` 밖, `header` 안에 `nav`와 형제로 둠

### 3-4. 연결 방식

- 메뉴의 `href="#about"` ↔ 섹션의 `id="about"` 이 짝을 이뤄 해당 위치로 이동
- `id`는 대소문자를 구분하므로 **모두 소문자**로 통일
- 폼의 `label for="email"` ↔ 입력칸 `id="email"` 로 연결 (글자를 눌러도 입력칸 선택됨)
- 에러 메시지 자리(`p#name-error` 등)를 입력칸 바로 아래에 **미리 비워 두고**, JS가 내용을 채움

### 3-5. 접근성

- 모든 이미지에 내용을 설명하는 `alt` 작성
- 기호만 있는 버튼(🌙, ☰)에 `aria-label`로 기능 설명
- 외부 링크는 `target="_blank"` + `rel="noopener noreferrer"` (보안)

---

## 4. CSS 설계 _(작성 중)_

| 기능 | 사용한 방법 | 이유 |
|---|---|---|
| 본문 가운데 정렬 | `max-width` + `margin: 0 auto` | 넓은 화면에서 글이 너무 퍼지지 않게 |
| 메뉴줄 | **Flexbox** (`display: flex`, `align-items`, `gap`) | 한 줄(1차원)로 나란히 놓는 배치 |
| 로고 왼쪽, 나머지 오른쪽 | 로고에 `margin-right: auto` | 남는 공간을 로고 오른쪽에 몰아 메뉴와 버튼을 오른쪽으로 밀기 |
| 메뉴 4개 가로 배치 | `nav ul { display: flex }` | Flex는 바로 아래 자식에만 적용되므로 ul에도 따로 지정 |
| 원형 프로필 사진 | `width`/`height` 같게 + `object-fit: cover` + `border-radius: 50%` | 세로로 긴 사진을 찌그러뜨리지 않고 정원으로 |
| 색 관리 | CSS 변수 (`:root`의 `--color-bg`, `--color-card`, `--color-text`, `--color-primary`) | 색을 한곳에서 바꾸고, 다크 모드에서 변수만 덮어쓰기 |
| 다크 모드 색 | `[data-theme="dark"]` 에서 같은 변수를 어두운 값으로 | html 태그에 속성 하나만 붙이면 전체 색이 바뀜 |
| 알약 버튼 | `.btn` (`border-radius: 999px`, padding) + `:hover` 에 `translateY`, `transition` | 누를 수 있는 버튼임을 보여 주고 부드럽게 반응 |
| Skills 카드 배치 | **Grid** `repeat(auto-fit, minmax(180px, 1fr))` | 화면 폭에 따라 한 줄 카드 수가 저절로 바뀜(2차원 배치) |
| 카드 입체감 | `box-shadow` + `:hover` 에 위로 뜨기 | 카드가 떠 있는 느낌, 마우스 반응 |
| 반응형 | **모바일 퍼스트**: 기본은 휴대폰, `@media (min-width: 768px)`, `(min-width: 1024px)` 로 덧붙이기 | 작은 화면부터 설계하고 넓어질 때 규칙 추가 |
| 모바일 메뉴 | 기본 `nav { display: none }`, `nav.active { display: block; width: 100%; order: 3 }` + header `flex-wrap: wrap` | ☰ 를 누르면 메뉴가 아래 줄에 나타남 |
| Contact 폼 | label `display: block`, 입력칸 `width: 100%` + `box-sizing: border-box` | 글자 아래 입력칸, 폭 넘침 없이 꽉 차게 |
| Footer | `text-align: center`, `ul`은 flex + `justify-content: center` | 가운데 정렬 |

---

## 4-1. JavaScript 설계 _(작성 중)_

기본 원칙: **사건(event) → 상태(state) → 화면(render)**. JS는 class나 속성(이름표)만 바꾸고, 보이는 모양은 CSS가 담당한다.

| 기능 | 사용한 방법 |
|---|---|
| ☰ 햄버거 메뉴 | `querySelector('#hamburger')`로 버튼 찾기, `addEventListener('click', ...)`, `nav.classList.toggle('active')` |
| 🌙 다크 모드 | `document.documentElement`(html 태그)에 `setAttribute('data-theme', 'dark')` / `removeAttribute`, `if / else`로 현재 상태를 보고 반대로 전환 |
| 다크 모드 기억 | 클릭할 때 `localStorage.setItem('theme', ...)`로 저장, 페이지가 열릴 때 `localStorage.getItem('theme')`을 읽어 dark면 바로 적용 |

---

## 5. 인터랙션 기준값 _(JS 작성 후 확정)_

| 기능 | 기준값 |
|---|---|
| 스크롤 탑 버튼 표시 | 300px 이상 스크롤 _(예정)_ |
| 네비게이션 배경 변경 | 60px 이상 스크롤 _(예정)_ |
| 스크롤 애니메이션 threshold | 0.2 _(예정)_ |

---

## 6. 작업 과정

| 날짜 | 작업 |
|---|---|
| 2026-12-10 | 화면 설계도(와이어프레임) 작성, HTML 뼈대 (header / main / section 5개 / footer) |
| 2026-12-11 | Git 저장소 시작, `.gitignore` 작성, 첫 커밋, GitHub 연결 |
| 2026-12-14 | HTML 마무리 (About, Footer, CSS/JS 연결), CSS 시작 (원형 사진, 가운데 정렬, Flexbox 메뉴줄, 변수, 버튼, Skills Grid, 모바일 퍼스트 768px) |
| 2026-12-15 | 1024px 제목 크게, 카드 hover, 다크 모드 색 변수 |
| 2026-12-16 | Footer 가운데, Contact 폼 꾸미기, **첫 JavaScript: ☰ 햄버거 메뉴** |
| 2026-12-17 | 🌙 다크 모드 버튼 + `localStorage`로 새로고침 후에도 유지 |

---

## 7. 스크린샷 _(배포 후 추가 예정)_

- 데스크톱
- 모바일
- 다크 모드
