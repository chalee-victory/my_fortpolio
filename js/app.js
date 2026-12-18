// app.js : 포트폴리오 동작 (직접 작성)
// 1) 찾기: 스위치와 전등을 찾아서 변수에 담기
const hamburger = document.querySelector('#hamburger');   // 힌트: id가 hamburger 인 버튼 (CSS 선택자처럼 #)
const nav = document.querySelector('nav');

// 2) 사건 연결: 스위치를 '클릭'하면 { } 안을 실행
hamburger.addEventListener('click', () => {
  // 3) 상태 바꾸기: active 이름표가 없으면 붙이고, 있으면 떼기
  nav.classList.toggle('active');                     // 힌트: "켰다 껐다"를 영어로 (t로 시작, 6글자)
});

// ===== 다크 모드 =====
// 1) 찾기: 🌙 버튼과 html 태그
const themeToggle = document.querySelector('#theme-toggle');
const html = document.documentElement;

// 페이지가 열리면: 수첩에 dark 라고 적혀 있으면 다크로 시작
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  html.setAttribute('data-theme', 'dark');
}

// 2) 사건 연결: 🌙 를 클릭하면
themeToggle.addEventListener('click', () => {
  if (html.getAttribute('data-theme') === 'dark') {
    // 어두우면 → 이름표 떼기 (밝게)
    html.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');   // ★ 수첩에 light 라고 적기
  } else {
    // 밝으면 → 이름표 붙이기 (어둡게)
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');    // ★ 수첩에 dark 라고 적기
  }
});

// ===== 스크롤 기능 =====
const header = document.querySelector('header');
const scrollTopBtn = document.querySelector('#scroll-top');

// 창을 스크롤할 때마다 실행
window.addEventListener('scroll', () => {            // 빈칸①: "스크롤" 사건 이름 (영어 소문자)
  // ② 60px 넘으면 메뉴줄에 scrolled 이름표
  if (window.scrollY > 60 ) {                      // 빈칸②: 과제의 메뉴줄 기준 숫자
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // ③ 300px 넘으면 맨 위로 버튼에 show 이름표
  if (window.scrollY > 300 ) {                      // 빈칸③: 과제의 버튼 기준 숫자
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

// ↑ 버튼을 누르면 맨 위(0)로 부드럽게
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =====================================================================
// 여기부터 아래는 12/18 과제 마무리 단계에서 추가한 코드입니다.
// 위의 직접 작성한 코드(햄버거, 다크 모드, 스크롤)는 그대로 두고,
// 같은 원리 "사건(event) → 상태(state) → 화면(render)" 으로 이어서 만들었습니다.
// =====================================================================


// ===== 햄버거 메뉴 보완 =====
// (1) 메뉴가 열렸는지 화면 읽기 프로그램에도 알려 주고, 아이콘을 ☰ / ✕ 로 바꾸기
const updateHamburger = () => {
  const isOpen = nav.classList.contains('active');      // 상태 읽기: 지금 열렸나?
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  hamburger.textContent = isOpen ? '✕' : '☰';
};

// 위쪽 햄버거 click 코드가 먼저 실행되어 active 를 바꾼 뒤, 이 코드가 아이콘을 맞춤
hamburger.addEventListener('click', updateHamburger);

// (2) 메뉴 링크를 누르면 메뉴 닫기 (이동한 뒤에도 메뉴가 화면을 가리지 않게)
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    updateHamburger();
  });
});


// ===== 다크 모드 보완 =====
// (1) 보너스: 저장된 설정이 없으면 운영체제(시스템)의 다크 모드 설정을 따르기
if (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  html.setAttribute('data-theme', 'dark');
}

// (2) 버튼 아이콘을 현재 테마에 맞추기: 어두우면 ☀️(밝게 바꾸기), 밝으면 🌙(어둡게 바꾸기)
const updateThemeIcon = () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

updateThemeIcon();                                    // 페이지가 열릴 때 한 번
themeToggle.addEventListener('click', updateThemeIcon); // 위쪽 click 코드가 테마를 바꾼 다음 아이콘 맞춤


// ===== 스크롤 등장 애니메이션 (IntersectionObserver) =====
// 센서등처럼: 섹션이 화면에 20% 이상 들어오면 visible 이름표를 붙인다.
const REVEAL_THRESHOLD = 0.2;
const revealSections = document.querySelectorAll('section');

// 문제: 휴대폰에서 Projects처럼 화면보다 5배 이상 긴 섹션은 아무리 스크롤해도 20%가 한꺼번에 보이지 않아
//       영영 나타나지 않았음. → "섹션의 20%" 또는 "화면 높이의 20%"만큼 보이면 나타나게 기준을 보완.
const isEnoughVisible = ({ intersectionRatio, intersectionRect, rootBounds }) =>
  intersectionRatio >= REVEAL_THRESHOLD ||
  (rootBounds !== null && intersectionRect.height >= rootBounds.height * REVEAL_THRESHOLD);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const { isIntersecting, target } = entry;         // 구조분해 할당으로 필요한 값만 꺼내기
    if (isIntersecting && isEnoughVisible(entry)) {
      target.classList.add('visible');
      revealObserver.unobserve(target);               // 한 번 나타났으면 더 지켜보지 않기
    }
  });
}, { threshold: [0, 0.05, 0.1, 0.15, REVEAL_THRESHOLD] });   // 긴 섹션도 조금씩 보일 때마다 다시 검사

revealSections.forEach((section) => {
  section.classList.add('reveal');   // JS가 직접 숨김 이름표를 붙임 → JS가 고장 나도 내용은 보임
  revealObserver.observe(section);
});


// ===== Contact 폼 유효성 검사 =====
// 상태: 각 입력칸이 "올바른가 / 틀렸나(에러 문구)" → 화면: 에러 문구와 빨간 테두리 표시/숨김
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // "글자@글자.글자" 모양인지 확인

// 입력칸마다: 어떤 칸인지, 에러를 어디에 쓸지, 어떻게 검사할지(규칙)
const fields = [
  {
    input: document.querySelector('#name'),
    error: document.querySelector('#name-error'),
    validate: (value) => (value === '' ? '이름을 입력해 주세요.' : ''),
  },
  {
    input: document.querySelector('#email'),
    error: document.querySelector('#email-error'),
    validate: (value) => {
      if (value === '') return '이메일을 입력해 주세요.';
      if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않아요. (예: name@example.com)';
      return '';
    },
  },
  {
    input: document.querySelector('#message'),
    error: document.querySelector('#message-error'),
    validate: (value) => {
      if (value === '') return '메시지를 입력해 주세요.';
      if (value.length < 10) return `메시지는 10자 이상 적어 주세요. (지금 ${value.length}자)`;
      return '';
    },
  },
];

// 한 칸 검사 → 에러 상태를 화면에 반영하고, 통과했는지 true/false 돌려주기
const validateField = ({ input, error, validate }) => {
  const message = validate(input.value.trim());
  error.textContent = message;                          // 에러 문구 표시 (없으면 빈칸 = 숨김)
  input.classList.toggle('invalid', message !== '');    // 틀렸으면 빨간 테두리
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
};

// input 사건: 한 번 검사를 받은(touched) 칸은 글자를 칠 때마다 바로 다시 검사
fields.forEach((field) => {
  field.input.addEventListener('input', () => {
    formSuccess.textContent = '';
    if (field.input.classList.contains('touched')) {
      validateField(field);
    }
  });
});

// ===== 메일 실제 전송 (보너스 3: Formspree) =====
// Formspree(formspree.io)에 가입해서 받은 폼 ID를 아래 따옴표 안에 넣으면 실제 메일이 와요.
// 예: 주소가 https://formspree.io/f/xyzabcd 이면 'xyzabcd'
// 비워 두면 "데모 모드": 검사와 성공 메시지만 보여 주고 메일은 보내지 않아요.
const FORMSPREE_ID = 'mwlbnqak';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;
const submitButton = contactForm.querySelector('button[type="submit"]');

// 전송이 끝나면 입력칸과 검사 표시를 처음 상태로 되돌리기
const resetContactForm = () => {
  contactForm.reset();
  fields.forEach(({ input }) => {
    input.classList.remove('touched', 'invalid');
    input.removeAttribute('aria-invalid');
  });
};

// 전송 상태 → 화면: 보내는 중 / 성공 / 실패 문구와 버튼 잠금
const showSendStatus = (text, isError = false) => {
  formSuccess.textContent = text;
  formSuccess.classList.toggle('send-error', isError);
};

// submit 사건: 새로고침(기본 동작)을 막고, 전부 검사한 뒤 메일 전송 → 결과 메시지
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  fields.forEach(({ input }) => input.classList.add('touched'));
  const results = fields.map(validateField);            // 칸마다 true/false 배열
  const isAllValid = results.every((ok) => ok);

  if (!isAllValid) {
    showSendStatus('');
    const firstInvalid = fields.find((field, index) => !results[index]);
    firstInvalid.input.focus();                         // 첫 번째 틀린 칸으로 커서 이동
    return;
  }

  const name = fields[0].input.value.trim();

  // 데모 모드: 아직 Formspree ID가 없으면 메일은 보내지 않고 검사 통과만 알려 주기
  if (FORMSPREE_ID === '') {
    showSendStatus(`${name}님, 입력 확인 완료! (아직 메일 연결 전이라 실제로 보내지지는 않았어요.)`);
    resetContactForm();
    return;
  }

  submitButton.disabled = true;                         // 두 번 누르기 방지
  showSendStatus('보내는 중...');

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(contactForm),                  // name, email, message 칸을 그대로 담기
    });
    if (!response.ok) {
      throw new Error(`전송 실패 (${response.status})`);
    }
    showSendStatus(`${name}님, 메시지가 잘 전달되었어요! 빠르게 답장드릴게요. 😊`);
    resetContactForm();
  } catch (error) {
    showSendStatus('메시지를 보내지 못했어요. 잠시 후 다시 시도해 주세요.', true);
  } finally {
    submitButton.disabled = false;
  }
});


// ===== Projects: GitHub API 연동 =====
// 상태 4가지: loading(로딩 중) / success(성공) / error(실패) / empty(빈 상태)
// 사건(페이지 열림, 다시 시도, 필터 클릭) → setProjectState(상태 변경) → renderProjects(화면 다시 그리기)
const GITHUB_USERNAME = 'chalee-victory';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
const ALL = '전체';
const NO_LANGUAGE = '기타';

const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const projectsFilter = document.querySelector('#projects-filter');

// 화면을 그리는 데 필요한 모든 정보를 한곳에 모아 둔 "상태"
const projectState = {
  status: 'loading',
  repos: [],
  filter: ALL,
  errorMessage: '',
};

// 상태를 바꾸면 항상 화면을 다시 그린다 (React의 setState → render 와 같은 생각)
const setProjectState = (changes) => {
  Object.assign(projectState, changes);
  renderProjects();
};

// 저장소 설명 등 외부 글자를 innerHTML 에 넣기 전에 태그로 해석되지 않게 바꾸기 (보안)
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// 저장소 하나 → 카드 HTML 한 덩어리 (구조분해 할당 + 템플릿 리터럴)
const createProjectCard = ({ name, description, html_url, language, stargazers_count, updated_at }) => {
  const updated = new Date(updated_at).toLocaleDateString('ko-KR');
  return `
    <article class="card project-card">
      <h3><a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a></h3>
      <p class="project-desc">${description ? escapeHTML(description) : '설명이 아직 없어요.'}</p>
      <ul class="project-meta">
        <li class="project-lang">${escapeHTML(language ?? NO_LANGUAGE)}</li>
        <li>⭐ ${stargazers_count}</li>
        <li>업데이트 ${updated}</li>
      </ul>
    </article>
  `;
};

// 언어 목록으로 필터 버튼 만들기: ['전체', 'Python', 'HTML', ...]
const renderFilterButtons = () => {
  const languages = [...new Set(projectState.repos.map(({ language }) => language ?? NO_LANGUAGE))];
  const buttons = [ALL, ...languages];

  projectsFilter.innerHTML = buttons
    .map((lang) => {
      const isActive = lang === projectState.filter;
      return `<button type="button" class="filter-btn${isActive ? ' active' : ''}" data-lang="${escapeHTML(lang)}" aria-pressed="${isActive}">${escapeHTML(lang)}</button>`;
    })
    .join('');
};

// 상태를 보고 Projects 섹션 전체를 다시 그리기
const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;

  if (status === 'loading') {
    projectsFilter.innerHTML = '';
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsFilter.innerHTML = '';
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status-box error">
        <p class="status-title">프로젝트를 불러올 수 없습니다.</p>
        <p class="status-detail">${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  if (status === 'empty') {
    projectsFilter.innerHTML = '';
    projectsGrid.innerHTML = '';
    projectsStatus.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  // status === 'success'
  renderFilterButtons();
  const visibleRepos = filter === ALL
    ? repos
    : repos.filter(({ language }) => (language ?? NO_LANGUAGE) === filter);   // filter: 조건에 맞는 것만

  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');      // map: 데이터 → 카드 HTML
};

// GitHub API 에서 저장소 목록 가져오기 (fetch + async/await + try/catch)
const loadProjects = async () => {
  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(API_URL);

    if (response.status === 403) {
      throw new Error('GitHub API 요청 한도(인증 없이 시간당 60회)를 넘었어요. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`GitHub 서버 응답 오류 (상태 코드 ${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);     // 남의 저장소를 복사한 fork 는 빼기

    setProjectState({
      status: repos.length === 0 ? 'empty' : 'success',
      repos,
      filter: ALL,
    });
  } catch (error) {
    const message = error instanceof TypeError
      ? '인터넷 연결을 확인해 주세요.'                     // fetch 자체가 실패(네트워크 끊김 등)
      : error.message;
    setProjectState({ status: 'error', errorMessage: message });
  }
};

// 다시 시도 버튼: 버튼이 매번 새로 그려지므로, 바깥 상자에 한 번만 연결(이벤트 위임)
projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) {
    loadProjects();
  }
});

// 필터 버튼 클릭 → 필터 상태 변경 → 목록 다시 그리기
projectsFilter.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (button) {
    setProjectState({ filter: button.dataset.lang });
  }
});

// 페이지가 열리면 바로 불러오기
loadProjects();
