// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Resume link guard (until a real resume.pdf is added) =====
const resumeLink = document.getElementById('resumeLink');
fetch('resume.pdf', { method: 'HEAD' }).then(res => {
  if(!res.ok) throw new Error('missing');
}).catch(() => {
  resumeLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Resume not uploaded yet — add resume.pdf to the project root to enable this download.');
  });
});

// ===== Contact form (front-end only placeholder) =====
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = '✓ Message captured locally — connect this form to Formspree, EmailJS, or a serverless function to actually receive it.';
  form.reset();
});
