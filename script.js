// ---- Hero terminal typing effect ----------------------------------
const outputLines = [
  '[+] resolving target ... niral_shekhat',
  '[+] role: Penetration Tester / Application Security Analyst',
  '[+] location: Ahmedabad, Gujarat, India',
  '[+] certifications: eJPT, CAP',
  '[+] status: open to security & red-team work',
];

function typeTerminal(el){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.textContent = outputLines.join('\n');
    return;
  }
  let lineIndex = 0, charIndex = 0;
  let display = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  function step(){
    if (lineIndex >= outputLines.length) return;
    const currentLine = outputLines[lineIndex];
    if (charIndex <= currentLine.length){
      display = outputLines.slice(0, lineIndex).join('\n') +
                (lineIndex > 0 ? '\n' : '') +
                currentLine.slice(0, charIndex);
      el.textContent = display;
      el.appendChild(cursor);
      charIndex++;
      setTimeout(step, 14 + Math.random() * 18);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(step, 220);
    }
  }
  step();
}

document.addEventListener('DOMContentLoaded', () => {
  const out = document.getElementById('typedOutput');
  if (out) typeTerminal(out);

  // ---- Scroll reveal ----------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.section-inner > *, .case, .cred, .log-entry'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => io.observe(el));

  // ---- Mobile nav toggle --------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks){
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
