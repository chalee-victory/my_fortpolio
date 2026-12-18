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