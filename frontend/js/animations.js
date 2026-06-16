/**
 * animations.js — Srinidhi Chits
 * Handles: scroll reveal, navbar scroll state, hamburger menu,
 *          scroll progress bar, counter animation, back-to-top.
 */

(function () {
  'use strict';

  /* ── Scroll Progress Bar ── */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrolled / total * 100) + '%';
  }, { passive: true });

  /* ── Navbar: scroll shrink & hamburger ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    const hamburger = document.querySelector('.navbar-hamburger');
    const navLinks  = document.querySelector('.navbar-links');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', open);
        // Animate hamburger → X
        const spans = hamburger.querySelectorAll('span');
        if (open) {
          spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          spans[1].style.opacity   = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
      });
      // Close when a link is clicked
      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('open');
          hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
      });
    }
  }

  /* ── IntersectionObserver: scroll reveal ── */
  const revealClasses = ['.animate-on-scroll', '.animate-fade-left', '.animate-fade-right', '.animate-zoom'];
  const revealEls = document.querySelectorAll(revealClasses.join(','));
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  /* ── Animated Counter ── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
  const counterEls = document.querySelectorAll('[data-target]');
  if (counterEls.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* ── Floating Buttons: chat toggle & back-to-top ── */
  const chatBtn = document.getElementById('floatChat');
  const topBtn  = document.getElementById('floatTop');
  const chatPanel = document.getElementById('chatbotPanel');

  if (chatBtn && chatPanel) {
    chatBtn.addEventListener('click', () => {
      chatPanel.classList.toggle('open');
    });
  }
  const closeChat = document.getElementById('closeChatbot');
  if (closeChat && chatPanel) {
    closeChat.addEventListener('click', () => chatPanel.classList.remove('open'));
  }

  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', () => {
      topBtn.style.opacity = window.scrollY > 300 ? '1' : '0.3';
    }, { passive: true });
  }

  /* ── Chatbot send logic ── */
  const chatForm  = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatMessageInput');
  const chatBody  = document.getElementById('chatBody');

  function appendMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `chat-message ${type}`;
    msg.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  if (chatForm) {
    chatForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = chatInput.value.trim();
      if (!msg) return;
      appendMessage(msg, 'user');
      chatInput.value = '';
      appendMessage('...', 'bot');
      try {
        const res  = await fetch('/api/chatbot.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg })
        });
        const data = await res.json();
        chatBody.lastChild.querySelector('p').textContent = data.response || 'I received your message!';
      } catch {
        chatBody.lastChild.querySelector('p').textContent = 'Connection error. Try again.';
      }
    });
  }

  /* ── Page leave transition ── */
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transform = 'translateY(-12px)';
        document.body.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        setTimeout(() => { window.location.href = href; }, 280);
      });
    }
  });

})();
