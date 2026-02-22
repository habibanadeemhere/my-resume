window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    loader.style.transition = 'opacity 0.5s ease';
    setTimeout(() => loader.style.display = 'none', 500);
  }, 2000);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 6 + 'px';
  cursor.style.top = mouseY - 6 + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX - 20) * 0.1;
  ringY += (mouseY - ringY - 20) * 0.1;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2)';
    ring.style.transform = 'scale(1.5)';
    ring.style.borderColor = 'var(--pink)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    ring.style.transform = 'scale(1)';
    ring.style.borderColor = 'var(--accent)';
  });
});

// Scroll progress
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scrollIndicator').style.width = (scrolled / total * 100) + '%';
});

// Typed effect
const phrases = ['Frontend Developer', 'UI Enthusiast', 'JavaScript Lover', 'React Developer', 'Open to Internships'];
let pi = 0, ci = 0, deleting = false;
function type() {
  const phrase = phrases[pi];
  const el = document.getElementById('typedText');
  if (!deleting) {
    el.textContent = phrase.slice(0, ci + 1);
    ci++;
    if (ci === phrase.length) { deleting = true; setTimeout(type, 1500); return; }
  } else {
    el.textContent = phrase.slice(0, ci - 1);
    ci--;
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
setTimeout(type, 2800);

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Skill bars
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.dataset.width + '%';
      });
      // Counters
      entry.target.querySelectorAll('.counter').forEach(counter => {
        const target = +counter.dataset.target;
        let current = 0;
        const step = target / 40;
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          counter.textContent = Math.floor(current);
          if (current >= target) clearInterval(interval);
        }, 30);
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .skill-card, .project-card, .stat-box, .edu-item').forEach(el => observer.observe(el));

// Skill card stagger
document.querySelectorAll('.skill-card').forEach((card, i) => {
  card.style.animationDelay = (i * 0.05) + 's';
  const fill = card.querySelector('.skill-fill');
  const skillObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      card.classList.add('visible');
      setTimeout(() => fill.style.width = fill.dataset.width + '%', 300 + i * 50);
    }
  }, { threshold: 0.2 });
  skillObserver.observe(card);
});

// Project card stagger
document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.animationDelay = (i * 0.15) + 's';
  const pcObs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) card.classList.add('visible');
  }, { threshold: 0.1 });
  pcObs.observe(card);
});

// Stat counter on scroll
document.querySelectorAll('.stat-box').forEach((box, i) => {
  box.style.animationDelay = (i * 0.1) + 's';
});

// Education items
document.querySelectorAll('.edu-item').forEach((item, i) => {
  item.style.transitionDelay = (i * 0.2) + 's';
  const eObs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) item.classList.add('visible');
  }, { threshold: 0.2 });
  eObs.observe(item);
});
