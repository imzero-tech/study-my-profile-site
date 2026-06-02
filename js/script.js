// 네비게이션 스크롤 배경 전환
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// 모바일 햄버거 메뉴 토글
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// 타이핑 애니메이션 (PHP → Ruby → Java → Kotlin 순환)
const words = ['PHP', 'Ruby', 'Java', 'Kotlin'];
let wordIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed');

function tick() {
  const word = words[wordIdx];
  typedEl.textContent = deleting ? word.slice(0, charIdx - 1) : word.slice(0, charIdx + 1);
  deleting ? charIdx-- : charIdx++;

  let delay = deleting ? 75 : 115;
  if (!deleting && charIdx === word.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    wordIdx = (wordIdx + 1) % words.length;
    delay = 320;
  }
  setTimeout(tick, delay);
}
tick();

// Intersection Observer — 스크롤 페이드인
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
