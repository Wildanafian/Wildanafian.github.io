// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer2.observe(s));

// Fade-up on scroll
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.getElementById('mobileOverlay');

  menu.classList.toggle('active');
  hamburger.classList.toggle('active');
  overlay.classList.toggle('active');

  // Prevent background scrolling when menu is open
  if (menu.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

// Interactive Skill & Project Highlighting
document.addEventListener('DOMContentLoaded', () => {
  const skillChips = document.querySelectorAll('.skill-chip[data-tech]');
  const projectCards = document.querySelectorAll('.project-card[data-techs]');

  // Hovering on skill chips
  skillChips.forEach(chip => {
    chip.addEventListener('mouseenter', () => {
      const tech = chip.getAttribute('data-tech');
      chip.classList.add('highlight');
      
      projectCards.forEach(card => {
        const techs = card.getAttribute('data-techs').split(' ');
        if (techs.includes(tech)) {
          card.classList.add('highlight');
          
          // Highlight matching tags inside the card
          card.querySelectorAll(`.tag[data-tech="${tech}"]`).forEach(tag => {
            tag.classList.add('highlight');
          });
        }
      });
    });

    chip.addEventListener('mouseleave', () => {
      const tech = chip.getAttribute('data-tech');
      chip.classList.remove('highlight');
      
      projectCards.forEach(card => {
        card.classList.remove('highlight');
        card.querySelectorAll('.tag.highlight').forEach(tag => {
          tag.classList.remove('highlight');
        });
      });
    });
  });

  // Hovering on project cards
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const techs = card.getAttribute('data-techs').split(' ');
      
      skillChips.forEach(chip => {
        if (techs.includes(chip.getAttribute('data-tech'))) {
          chip.classList.add('highlight');
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      skillChips.forEach(chip => {
        chip.classList.remove('highlight');
      });
    });
  });

  // Set current year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
