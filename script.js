// ===== Kumail Abbas Portfolio — script.js =====

document.addEventListener('DOMContentLoaded', () => {

  // ─── Developer Status Rotation ─────────────────────────────
  const statusStates = [
    { icon: 'code', text: 'Coding...', colorClass: 'color-green' },
    { icon: 'coffee', text: 'Caffeinating...', colorClass: 'color-amber' },
    { icon: 'bug', text: 'Debugging...', colorClass: 'color-red' },
    { icon: 'zap', text: 'Optimizing...', colorClass: 'color-blue' },
    { icon: 'terminal', text: 'Deploying...', colorClass: 'color-purple' },
  ];

  const statusIcons = {
    code: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    coffee: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
    bug: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    terminal: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
  };

  let currentStateIndex = 0;
  const statusTextEl = document.getElementById('dev-status-text');

  function rotateStatus() {
    currentStateIndex = (currentStateIndex + 1) % statusStates.length;
    const state = statusStates[currentStateIndex];

    statusTextEl.style.opacity = '0';
    statusTextEl.style.transform = 'translateY(8px)';

    setTimeout(() => {
      statusTextEl.className = 'status-text ' + state.colorClass;
      statusTextEl.innerHTML = statusIcons[state.icon] + ' ' + state.text;
      statusTextEl.style.opacity = '1';
      statusTextEl.style.transform = 'translateY(0)';
    }, 200);
  }

  setInterval(rotateStatus, 2200);

  // ─── Terminal Typing Animation ─────────────────────────────
  const codeSnippets = [
    "const developer = 'Kumail Abbas';",
    "function buildAmazingApps() {",
    "  return 'Flutter + React';",
    "}",
    "// Coffee.exe has stopped working",
    "git commit -m 'Another day, another bug fixed'",
    "console.log('Hello, World! 👋');",
    "SELECT * FROM skills WHERE passion = true;",
  ];

  let currentSnippet = 0;
  const terminalCodeEl = document.getElementById('terminal-code');

  function typeSnippet() {
    const snippet = codeSnippets[currentSnippet];
    terminalCodeEl.textContent = '';
    let charIndex = 0;

    function typeChar() {
      if (charIndex < snippet.length) {
        terminalCodeEl.textContent += snippet.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 40 + Math.random() * 30);
      } else {
        setTimeout(() => {
          currentSnippet = (currentSnippet + 1) % codeSnippets.length;
          typeSnippet();
        }, 2500);
      }
    }

    typeChar();
  }

  typeSnippet();

  // ─── Mobile Menu Toggle ────────────────────────────────────
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  let menuOpen = false;

  mobileToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    menuIcon.style.display = menuOpen ? 'none' : 'block';
    closeIcon.style.display = menuOpen ? 'block' : 'none';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    });
  });

  // ─── Smooth Scroll for all anchor links ────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ─── Active Nav Highlighting (Intersection Observer) ───────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.35, rootMargin: '-80px 0px -40% 0px' }
  );

  sections.forEach(section => sectionObserver.observe(section));

  // ─── Scroll Reveal Animations ──────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Skill Bar Animations ─────────────────────────────────
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.dataset.width;
          entry.target.style.width = targetWidth;
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ─── Header scroll class ──────────────────────────────────
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // ─── Contact Form Handling (Formspree Integration) ────────
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const name = this.elements['name'].value.trim();
      const email = this.elements['email'].value.trim();
      const subject = this.elements['subject'].value.trim();
      const message = this.elements['message'].value.trim();

      if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      const btn = this.querySelector('.btn-submit');
      const originalText = btn.textContent;
      btn.textContent = '⚡ Sending message...';
      btn.disabled = true;

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://formspree.io/f/xkjngqjb', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          showFormMessage('🎉 Thank you! Your message has been sent successfully. I will get back to you soon!', 'success');
          contactForm.reset();
        } else {
          const data = await response.json();
          if (data && data.errors) {
            const errorMsg = data.errors.map(err => err.message).join(', ');
            showFormMessage(`⚠️ ${errorMsg}`, 'error');
          } else {
            showFormMessage('⚠️ Oops! There was a problem sending your message. Please try again or email me directly at kumailabbas9246@gmail.com.', 'error');
          }
        }
      } catch (error) {
        showFormMessage('⚠️ Network error. Please check your connection or email me directly at kumailabbas9246@gmail.com.', 'error');
      } finally {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });
  }

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';

    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 7000);
  }


  // ==========================================================================
  //  AI CHATBOT — Complete Rewrite with All Enhancements
  // ==========================================================================

  // ─── DOM References ──────────────────────────────────────────
  const chatbotTrigger = document.getElementById('chatbot-trigger');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
  const chatbotClearBtn = document.getElementById('chatbot-clear-btn');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotForm = document.getElementById('chatbot-input-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotQuickChips = document.getElementById('chatbot-quick-chips');
  const chatbotSoundBtn = document.getElementById('chatbot-sound-btn');
  const chatbotSettingsBtn = document.getElementById('chatbot-settings-btn');
  const settingsModal = document.getElementById('chatbot-settings-modal');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  const settingsSaveBtn = document.getElementById('settings-save-btn');
  const apiKeyInput = document.getElementById('gemini-api-key');
  const voiceMicBtn = document.getElementById('voice-mic-btn');

  const iconBot = chatbotTrigger ? chatbotTrigger.querySelector('.icon-bot') : null;
  const iconClose = chatbotTrigger ? chatbotTrigger.querySelector('.icon-close') : null;

  let isChatOpen = false;
  let soundEnabled = true;
  let conversationContext = []; // Tracks last few topics for follow-up
  let geminiApiKey = localStorage.getItem('kumail_gemini_key') || '';

  // ─── Sound Effects ───────────────────────────────────────────
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;

  function playSound(type) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      gain.gain.value = 0.08;

      if (type === 'send') {
        osc.frequency.value = 600;
        osc.type = 'sine';
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === 'receive') {
        osc.frequency.value = 800;
        osc.type = 'sine';
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        osc.start();
        setTimeout(() => {
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          osc2.connect(gain2);
          gain2.connect(audioCtx.destination);
          gain2.gain.value = 0.06;
          osc2.frequency.value = 1000;
          osc2.type = 'sine';
          gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
          osc2.start();
          osc2.stop(audioCtx.currentTime + 0.15);
        }, 100);
        osc.stop(audioCtx.currentTime + 0.1);
      } else if (type === 'open') {
        osc.frequency.value = 400;
        osc.type = 'sine';
        osc.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      }
    } catch (e) { /* silent fail */ }
  }

  // ─── Toggle Chatbot Window ───────────────────────────────────
  function toggleChatbot(show) {
    isChatOpen = typeof show === 'boolean' ? show : !isChatOpen;
    chatbotWindow.classList.toggle('active', isChatOpen);
    chatbotWindow.setAttribute('aria-hidden', !isChatOpen);

    if (iconBot && iconClose) {
      iconBot.style.display = isChatOpen ? 'none' : 'block';
      iconClose.style.display = isChatOpen ? 'block' : 'none';
    }

    if (isChatOpen) {
      playSound('open');
      setTimeout(() => chatbotInput.focus(), 300);
    }
  }

  // Make toggleChatbot globally accessible for inline onclick handlers
  window.toggleChatbot = toggleChatbot;

  if (chatbotTrigger) {
    chatbotTrigger.addEventListener('click', () => toggleChatbot());
  }

  if (chatbotCloseBtn) {
    chatbotCloseBtn.addEventListener('click', () => toggleChatbot(false));
  }

  // ─── Sound Toggle ────────────────────────────────────────────
  if (chatbotSoundBtn) {
    // Restore preference
    const savedSound = localStorage.getItem('kumail_chat_sound');
    if (savedSound !== null) soundEnabled = savedSound === 'true';
    updateSoundBtnIcon();

    chatbotSoundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('kumail_chat_sound', soundEnabled);
      updateSoundBtnIcon();
    });
  }

  function updateSoundBtnIcon() {
    if (!chatbotSoundBtn) return;
    chatbotSoundBtn.innerHTML = soundEnabled
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    chatbotSoundBtn.title = soundEnabled ? 'Mute Sounds' : 'Unmute Sounds';
  }

  // ─── Settings Modal (Gemini API Key) ─────────────────────────
  if (chatbotSettingsBtn && settingsModal) {
    chatbotSettingsBtn.addEventListener('click', () => {
      settingsModal.classList.toggle('active');
      if (apiKeyInput) apiKeyInput.value = geminiApiKey;
    });
  }

  if (settingsCloseBtn) {
    settingsCloseBtn.addEventListener('click', () => {
      settingsModal.classList.remove('active');
    });
  }

  if (settingsSaveBtn) {
    settingsSaveBtn.addEventListener('click', () => {
      geminiApiKey = apiKeyInput ? apiKeyInput.value.trim() : '';
      localStorage.setItem('kumail_gemini_key', geminiApiKey);
      settingsModal.classList.remove('active');
      appendBotMessage(`<p>✅ API key ${geminiApiKey ? 'saved' : 'cleared'} successfully! ${geminiApiKey ? 'I\'ll use Gemini AI for advanced questions now.' : 'Using local knowledge base only.'}</p>`);
    });
  }

  // ─── Clear Chat History ──────────────────────────────────────
  if (chatbotClearBtn) {
    chatbotClearBtn.addEventListener('click', () => {
      conversationContext = [];
      localStorage.removeItem('kumail_chat_history');
      chatbotMessages.innerHTML = '';
      appendBotMessage(`<p>Chat cleared! 🧹 How can I help you today regarding <strong>Kumail Abbas</strong>?</p>`);
    });
  }

  // ─── Quick Chips Click Event ─────────────────────────────────
  if (chatbotQuickChips) {
    chatbotQuickChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip-btn');
      if (chip && chip.dataset.query) {
        handleUserQuery(chip.dataset.query);
      }
    });
  }

  // ─── Handle Form Submission ──────────────────────────────────
  if (chatbotForm) {
    chatbotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = chatbotInput.value.trim();
      if (query) {
        handleUserQuery(query);
        chatbotInput.value = '';
      }
    });
  }

  // ─── Main Query Handler ──────────────────────────────────────
  async function handleUserQuery(queryText) {
    appendUserMessage(queryText);
    playSound('send');
    showTypingIndicator();

    const delay = Math.min(1000, Math.max(400, queryText.length * 12));

    // Try local knowledge base first
    const localResult = generateBotResponse(queryText);

    if (localResult.confidence >= 0.3 || !geminiApiKey) {
      // Good local match or no API key — use local response
      setTimeout(() => {
        removeTypingIndicator();
        appendBotMessage(localResult.html);
        playSound('receive');
        saveChatHistory();
      }, delay);
    } else {
      // Low confidence + API key available — try Gemini
      setTimeout(async () => {
        try {
          const geminiResponse = await callGeminiAPI(queryText);
          removeTypingIndicator();
          appendBotMessage(geminiResponse);
          playSound('receive');
        } catch (err) {
          removeTypingIndicator();
          // Fall back to local on API error
          appendBotMessage(localResult.html + `<p style="font-size:0.7rem; color: var(--text-muted); margin-top:0.5rem;">💡 <em>Tip: For more detailed answers, ensure a valid Gemini API key is set in ⚙️ Settings.</em></p>`);
          playSound('receive');
        }
        saveChatHistory();
      }, delay);
    }
  }

  // ─── Message Rendering ───────────────────────────────────────
  function appendUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg user-msg';
    msgDiv.innerHTML = `
      <div class="msg-avatar">👤</div>
      <div class="msg-content">
        <p>${escapeHtml(text)}</p>
      </div>
    `;
    chatbotMessages.appendChild(msgDiv);
    scrollToBottom();
  }

  function appendBotMessage(htmlContent) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg bot-msg';
    msgDiv.innerHTML = `
      <div class="msg-avatar">🤖</div>
      <div class="msg-content">
        ${htmlContent}
      </div>
    `;
    chatbotMessages.appendChild(msgDiv);
    scrollToBottom();
  }

  function showTypingIndicator() {
    removeTypingIndicator();
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-msg bot-msg typing-msg';
    typingDiv.id = 'typing-indicator-msg';
    typingDiv.innerHTML = `
      <div class="msg-avatar">🤖</div>
      <div class="msg-content typing-indicator">
        <div class="typing-shimmer"></div>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const el = document.getElementById('typing-indicator-msg');
    if (el) el.remove();
  }

  function scrollToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    })[m]);
  }

  // ─── Chat History Persistence ────────────────────────────────
  const CHAT_STORAGE_KEY = 'kumail_chat_history';
  const CHAT_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours

  function saveChatHistory() {
    try {
      const messages = [];
      chatbotMessages.querySelectorAll('.chat-msg:not(.typing-msg)').forEach(msg => {
        messages.push({
          type: msg.classList.contains('user-msg') ? 'user' : 'bot',
          html: msg.querySelector('.msg-content').innerHTML,
        });
      });
      const data = {
        timestamp: Date.now(),
        messages: messages,
        context: conversationContext.slice(-5),
      };
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* storage full or blocked */ }
  }

  function restoreChatHistory() {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (!raw) return false;

      const data = JSON.parse(raw);

      // Check expiry
      if (Date.now() - data.timestamp > CHAT_EXPIRY_MS) {
        localStorage.removeItem(CHAT_STORAGE_KEY);
        return false;
      }

      if (data.messages && data.messages.length > 1) {
        chatbotMessages.innerHTML = '';
        data.messages.forEach(msg => {
          const msgDiv = document.createElement('div');
          msgDiv.className = msg.type === 'user' ? 'chat-msg user-msg' : 'chat-msg bot-msg';
          msgDiv.innerHTML = `
            <div class="msg-avatar">${msg.type === 'user' ? '👤' : '🤖'}</div>
            <div class="msg-content">${msg.html}</div>
          `;
          chatbotMessages.appendChild(msgDiv);
        });

        // Add restoration notice
        const noticeDiv = document.createElement('div');
        noticeDiv.className = 'chat-restored-notice';
        noticeDiv.innerHTML = `<span>💬 Conversation restored</span>`;
        chatbotMessages.appendChild(noticeDiv);

        if (data.context) conversationContext = data.context;
        scrollToBottom();
        return true;
      }
    } catch (e) { /* corrupt data, ignore */ }
    return false;
  }

  // Restore chat on load
  restoreChatHistory();

  // ─── Google Gemini API Integration ───────────────────────────
  async function callGeminiAPI(userQuery) {
    const systemPrompt = `You are Kumail Abbas's personal AI assistant embedded in his portfolio website. Answer questions about Kumail using ONLY the following information. Keep responses concise, friendly, and formatted with HTML tags (p, ul, li, strong, em). Use emojis tastefully.

KUMAIL'S PROFILE:
- Name: Kumail Abbas
- Role: Software Engineering Student
- University: NUML (National University of Modern Languages), Islamabad
- CGPA: 3.55/4.0 (maintained above 3.5 throughout)
- Degree: BS Software Engineering (2023-2027)
- Previous: Intermediate (FSc) from Army Public School & College System, Okara Cantt (2021, 67%)

SKILLS:
- Languages: Java (80%), Python (75%), C++ (78%), C# (70%), Dart (82%), PHP (85%), HTML/CSS/JS (88%)
- Frameworks: Flutter (83%), React (80%)
- Databases: MySQL (85%), SQLite (78%), MongoDB (70%)
- Tools: Git (80%), Figma (72%), Android Studio
- Other: REST APIs, AI/ML fundamentals

PROJECTS:
1. Art & Craft Handicraft Store - E-commerce platform for traditional handcrafted products (PHP, MySQL, HTML/CSS/JS). Responsive UI bridging artisans with digital customers.
2. Blood Donation Finder - Cross-platform mobile app (Flutter, Dart, SQLite). Offline-capable with Haversine formula for location-based donor search within 50km radius.

CONTACT:
- Email: kumailabbas9246@gmail.com
- Phone: 03069560115
- Location: Islamabad, Pakistan
- LinkedIn: linkedin.com/in/kumail-abbas-909027379
- GitHub: github.com/kumailabbas9246-creator

LANGUAGES SPOKEN: Pashto (Mother Tongue), Urdu (Fluent), English (Fluent)
VOLUNTEER: Organized Rashan Drive food distribution for underprivileged families in Islamabad
STATUS: Actively seeking internship or junior developer roles in Web Dev, Mobile Dev, or AI/ML

If asked something NOT in the above info, politely say you can only answer questions about Kumail and suggest relevant topics.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + '\n\nUser question: ' + userQuery }] }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      })
    });

    if (!response.ok) throw new Error('API request failed');

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error('Empty response');

    // The response may contain markdown, convert basic patterns to HTML
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>')
      .replace(/- /g, '• ');

    return `<div class="gemini-response"><p class="gemini-badge">✨ Powered by Gemini AI</p>${html}</div>`;
  }


  // ==========================================================================
  //  ENHANCED KNOWLEDGE BASE — Weighted Fuzzy Matching
  // ==========================================================================

  // Topic definitions with keywords, weights, and response generators
  const knowledgeBase = [
    {
      id: 'greeting',
      keywords: ['hi', 'hello', 'hey', 'greetings', 'aoa', 'assalam', 'wassup', 'good morning', 'good evening', 'hey there', 'hola', 'sup', 'yo', 'howdy'],
      weight: 1.5,
      response: () => `
        <p>Hello! 👋 I'm Kumail's AI Assistant.</p>
        <p>You can ask me anything about Kumail Abbas! Here are a few popular topics:</p>
        <ul>
          <li><strong>🎓 Education & CGPA</strong></li>
          <li><strong>🛠️ Skills & Tech Stack</strong></li>
          <li><strong>🚀 Featured Projects</strong></li>
          <li><strong>📫 Contact & Hiring</strong></li>
          <li><strong>📄 Download Resume</strong></li>
        </ul>
      `
    },
    {
      id: 'about',
      keywords: ['who', 'about', 'introduction', 'bio', 'summary', 'yourself', 'tell me about', 'who is kumail', 'who are you', 'who made', 'background', 'profile', 'describe'],
      weight: 1.2,
      response: () => `
        <p><strong>Kumail Abbas</strong> is a Software Engineering student at <strong>NUML University, Islamabad</strong> (CGPA: <strong>3.55/4.0</strong>).</p>
        <p>He specializes in:</p>
        <ul>
          <li>🌐 <strong>Full-Stack Web Development</strong> (PHP, MySQL, React, HTML/CSS/JS)</li>
          <li>📱 <strong>Cross-Platform Mobile Apps</strong> (Flutter, Dart, SQLite)</li>
          <li>⚡ <strong>Algorithmic Solutions</strong> (Location matching with Haversine formula)</li>
        </ul>
        <p>He is currently actively seeking <strong>internship or junior developer roles</strong>!</p>
        <a href="#about" class="chat-btn-action" onclick="toggleChatbot(false)">📖 View About Section</a>
        ${buildFollowUps(['What are his skills?', 'Show me his projects', 'How can I contact him?'])}
      `
    },
    {
      id: 'education',
      keywords: ['cgpa', 'gpa', 'marks', 'grade', 'education', 'study', 'degree', 'numl', 'university', 'school', 'college', 'aps', 'fsc', 'academic', 'semester', 'result', 'percentage', 'qualification', 'intermediate', 'bachelor'],
      weight: 1.3,
      response: () => `
        <p>🎓 <strong>Education & Academic Background:</strong></p>
        <ul>
          <li><strong>BS Software Engineering:</strong> NUML University, Islamabad (2023 – 2027) | <strong style="color:#10b981;">CGPA: 3.55 / 4.0</strong> (Maintained above 3.5 throughout).</li>
          <li><strong>Intermediate (FSc):</strong> Army Public School & College System (APS&C), Okara Cantt (2021) | 67%.</li>
        </ul>
        <a href="#education" class="chat-btn-action" onclick="toggleChatbot(false)">🎓 Jump to Education</a>
        ${buildFollowUps(['What skills does he have?', 'Tell me about his projects'])}
      `
    },
    {
      id: 'skills',
      keywords: ['skill', 'skills', 'tech', 'technology', 'technologies', 'stack', 'language', 'languages', 'programming', 'flutter', 'react', 'php', 'python', 'java', 'c++', 'c#', 'mysql', 'sqlite', 'mongodb', 'git', 'figma', 'dart', 'code', 'framework', 'database', 'tool', 'tools', 'expertise', 'proficiency', 'proficient', 'know', 'capable'],
      weight: 1.2,
      response: () => `
        <p>🛠️ <strong>Kumail's Technical Skills:</strong></p>
        <ul>
          <li><strong>Languages:</strong> Java (80%), Python (75%), C++ (78%), C# (70%), Dart (82%), PHP (85%), HTML/CSS/JS (88%)</li>
          <li><strong>Mobile & Web:</strong> Flutter (83%), React (80%), REST APIs</li>
          <li><strong>Databases:</strong> MySQL (85%), SQLite (78%), MongoDB (70%)</li>
          <li><strong>Tools:</strong> Git (80%), Figma (72%), Android Studio</li>
        </ul>
        <a href="#skills" class="chat-btn-action" onclick="toggleChatbot(false)">📊 View Skills Chart</a>
        ${buildFollowUps(['What projects has he built?', 'How can I hire him?'])}
      `
    },
    {
      id: 'projects',
      keywords: ['project', 'projects', 'work', 'handicraft', 'blood donation', 'flutter app', 'web app', 'e-commerce', 'haversine', 'sqlite app', 'portfolio', 'app', 'built', 'build', 'developed', 'create', 'made', 'application'],
      weight: 1.2,
      response: () => `
        <p>🚀 <strong>Kumail's Featured Projects:</strong></p>
        <ol style="margin-left:1rem; margin-bottom:0.5rem;">
          <li style="margin-bottom:0.6rem;">
            <strong>🛒 Art & Craft Handicraft Store:</strong> E-commerce web platform for local artisans built with <em>PHP, MySQL, HTML/CSS/JS</em>. Designed responsive UI to bridge artisans with digital customers.
          </li>
          <li>
            <strong>🩸 Blood Donation Finder:</strong> Cross-platform mobile app built with <em>Flutter & SQLite</em> with offline functionality and location-based donor search using the Haversine formula (50km radius).
          </li>
        </ol>
        <a href="#projects" class="chat-btn-action" onclick="toggleChatbot(false)">📂 Explore Projects</a>
        ${buildFollowUps(['What technologies did he use?', 'How to contact Kumail?'])}
      `
    },
    {
      id: 'contact',
      keywords: ['contact', 'email', 'phone', 'number', 'call', 'reach', 'hire', 'internship', 'job', 'role', 'available', 'location', 'city', 'address', 'linkedin', 'github', 'gmail', 'connect', 'message', 'whatsapp', 'recruit', 'opportunity', 'openings', 'vacancy'],
      weight: 1.3,
      response: () => `
        <p>📫 <strong>Get in Touch with Kumail Abbas:</strong></p>
        <ul>
          <li>📧 <strong>Email:</strong> <a href="mailto:kumailabbas9246@gmail.com" style="color:var(--purple-400);">kumailabbas9246@gmail.com</a></li>
          <li>📞 <strong>Phone:</strong> <a href="tel:03069560115" style="color:var(--purple-400);">03069560115</a></li>
          <li>📍 <strong>Location:</strong> Islamabad, Pakistan</li>
          <li>💼 <strong>Status:</strong> Open for Internships & Junior Developer roles in Web, Mobile, or AI/ML!</li>
        </ul>
        <div style="margin-top:0.4rem;">
          <a href="#contact" class="chat-btn-action" onclick="toggleChatbot(false)">📩 Send a Message</a>
          <a href="https://www.linkedin.com/in/kumail-abbas-909027379" target="_blank" rel="noopener noreferrer" class="chat-btn-action">🔗 LinkedIn Profile</a>
        </div>
        ${buildFollowUps(['Download his resume', 'What are his career goals?'])}
      `
    },
    {
      id: 'volunteer',
      keywords: ['volunteer', 'community', 'rashan', 'food', 'drive', 'social', 'extracurricular', 'activity', 'activities', 'charity', 'giving', 'help', 'poor', 'underprivileged', 'leadership'],
      weight: 1.0,
      response: () => `
        <p>🤝 <strong>Community Leadership & Volunteer Work:</strong></p>
        <p>Kumail organized the <strong>Rashan Drive — Community Food Distribution</strong> for underprivileged families in Islamabad, demonstrating civic responsibility, empathy, and leadership.</p>
        <p>This experience highlights his strong <strong>interpersonal skills</strong> and commitment to making a positive social impact beyond code. 💪</p>
        ${buildFollowUps(['Tell me about his education', 'What are his career goals?'])}
      `
    },
    {
      id: 'languages',
      keywords: ['speak', 'spoken', 'english', 'urdu', 'pashto', 'mother tongue', 'fluency', 'language spoken', 'multilingual', 'bilingual', 'communication'],
      weight: 1.0,
      response: () => `
        <p>🗣️ <strong>Languages Spoken by Kumail:</strong></p>
        <ul>
          <li>🏠 <strong>Pashto:</strong> Mother Tongue</li>
          <li>🇵🇰 <strong>Urdu:</strong> Fluent</li>
          <li>🌍 <strong>English:</strong> Fluent</li>
        </ul>
        <p>Kumail is a trilingual communicator, enabling him to collaborate effectively in diverse teams!</p>
        ${buildFollowUps(['What about his education?', 'How can I contact him?'])}
      `
    },
    {
      id: 'career',
      keywords: ['career', 'goal', 'goals', 'future', 'plan', 'aspiration', 'ambition', 'dream', 'where do you see', 'objective', 'aim', 'seeking', 'looking for', 'interest', 'passion', 'want to work'],
      weight: 1.1,
      response: () => `
        <p>🎯 <strong>Kumail's Career Goals:</strong></p>
        <ul>
          <li>🔍 Actively seeking <strong>internship or junior developer roles</strong></li>
          <li>🌐 Primary interest areas: <strong>Web Development, Mobile App Development, AI/ML</strong></li>
          <li>📈 Long-term goal: Become a full-stack expert with specialization in AI-powered solutions</li>
          <li>🏢 Open to both <strong>remote and on-site</strong> opportunities</li>
        </ul>
        <p>He brings a strong academic foundation (CGPA 3.55), hands-on project experience, and a passion for building real-world solutions! 🚀</p>
        <a href="#contact" class="chat-btn-action" onclick="toggleChatbot(false)">📩 Get in Touch</a>
        ${buildFollowUps(['What are his skills?', 'Show me his projects'])}
      `
    },
    {
      id: 'resume',
      keywords: ['resume', 'cv', 'download', 'curriculum vitae', 'pdf', 'document', 'hire sheet', 'portfolio download'],
      weight: 1.5,
      response: () => `
        <p>📄 <strong>Kumail's Resume / CV:</strong></p>
        <p>You can download Kumail's complete resume with all his qualifications, skills, projects, and contact info.</p>
        <div style="margin-top:0.5rem;">
          <a href="#" onclick="generateAndDownloadResume(); return false;" class="chat-btn-action" style="background: var(--gradient-primary); color: #fff; border: none; padding: 0.5rem 1rem;">📥 Download Resume (PDF)</a>
        </div>
        <p style="margin-top:0.5rem; font-size:0.78rem; color: var(--text-muted);">The resume will be generated and downloaded automatically.</p>
        ${buildFollowUps(['What are his skills?', 'How to contact him?'])}
      `
    },
    {
      id: 'hobbies',
      keywords: ['hobby', 'hobbies', 'fun', 'free time', 'interest', 'enjoy', 'like to do', 'outside work', 'leisure', 'pastime'],
      weight: 0.9,
      response: () => `
        <p>🎮 <strong>Beyond the Code:</strong></p>
        <p>While Kumail is primarily focused on software development, he also:</p>
        <ul>
          <li>📚 Enjoys continuous learning and exploring new technologies</li>
          <li>🤝 Participates in community service (organized the Rashan Drive)</li>
          <li>💡 Builds side projects to experiment with new frameworks</li>
          <li>☕ Is powered by an unhealthy amount of coffee (as his terminal jokes reveal!)</li>
        </ul>
        ${buildFollowUps(['What are his career goals?', 'Tell me about his projects'])}
      `
    },
    {
      id: 'availability',
      keywords: ['available', 'availability', 'timezone', 'time zone', 'hours', 'when', 'schedule', 'start', 'join', 'immediate', 'notice period', 'relocate', 'remote', 'onsite', 'on-site', 'hybrid'],
      weight: 1.1,
      response: () => `
        <p>⏰ <strong>Availability & Work Preferences:</strong></p>
        <ul>
          <li>📅 <strong>Status:</strong> Currently a student (expected graduation 2027), available for internships & part-time/full-time junior roles</li>
          <li>🌍 <strong>Timezone:</strong> PKT (Pakistan Standard Time, UTC+5)</li>
          <li>🏠 <strong>Work Mode:</strong> Open to both <strong>remote and on-site</strong> opportunities</li>
          <li>📍 <strong>Location:</strong> Based in Islamabad, Pakistan — willing to relocate</li>
          <li>⚡ <strong>Notice:</strong> Can start immediately for internship roles</li>
        </ul>
        <a href="#contact" class="chat-btn-action" onclick="toggleChatbot(false)">📩 Let's Connect</a>
        ${buildFollowUps(['What are his skills?', 'Download his resume'])}
      `
    },
    {
      id: 'thanks',
      keywords: ['thanks', 'thank you', 'thankyou', 'appreciate', 'great', 'awesome', 'cool', 'nice', 'helpful', 'perfect', 'good job', 'well done', 'amazing'],
      weight: 1.4,
      response: () => {
        const replies = [
          `<p>You're welcome! 😊 Happy to help. Feel free to ask anything else about Kumail!</p>`,
          `<p>Glad I could help! 🎉 Is there anything else you'd like to know?</p>`,
          `<p>Thanks for the kind words! 🙏 Let me know if you need more info about Kumail.</p>`,
          `<p>Anytime! 😄 Don't hesitate to ask more questions!</p>`,
        ];
        return replies[Math.floor(Math.random() * replies.length)];
      }
    },
    {
      id: 'followup',
      keywords: ['tell me more', 'more info', 'more details', 'elaborate', 'what else', 'anything else', 'continue', 'go on', 'expand', 'details'],
      weight: 1.0,
      response: () => {
        // Use conversation context to provide follow-up
        const lastTopic = conversationContext[conversationContext.length - 1];
        if (lastTopic) {
          const topic = knowledgeBase.find(kb => kb.id === lastTopic);
          if (topic && topic.id !== 'followup' && topic.id !== 'greeting' && topic.id !== 'thanks') {
            return topic.response();
          }
        }
        return `
          <p>Sure! Here's what I can tell you about Kumail:</p>
          <ul>
            <li>🎓 <strong>Education</strong> — BS Software Engineering at NUML (CGPA 3.55)</li>
            <li>🛠️ <strong>Skills</strong> — PHP, Flutter, React, Python, Java, and more</li>
            <li>🚀 <strong>Projects</strong> — Handicraft Store & Blood Donation App</li>
            <li>📫 <strong>Contact</strong> — Email, Phone, LinkedIn</li>
            <li>📄 <strong>Resume</strong> — Download his full CV</li>
            <li>🎯 <strong>Career Goals</strong> — Seeking internship/junior roles</li>
          </ul>
          <p>What topic interests you most? 🤔</p>
        `;
      }
    }
  ];

  // ─── Fuzzy Matching Engine ───────────────────────────────────
  function generateBotResponse(input) {
    const q = input.toLowerCase().trim();
    const words = q.split(/\s+/);

    let bestMatch = null;
    let bestScore = 0;

    for (const topic of knowledgeBase) {
      let score = 0;

      for (const keyword of topic.keywords) {
        // Exact word match
        if (words.includes(keyword)) {
          score += 3 * topic.weight;
          continue;
        }

        // Phrase match (multi-word keywords)
        if (keyword.includes(' ') && q.includes(keyword)) {
          score += 5 * topic.weight;
          continue;
        }

        // Substring match
        if (q.includes(keyword)) {
          score += 2 * topic.weight;
          continue;
        }

        // Fuzzy match — check each word for close matches (edit distance <= 2)
        for (const word of words) {
          if (word.length >= 3 && keyword.length >= 3) {
            const dist = levenshteinDistance(word, keyword);
            if (dist <= 2 && dist < Math.min(word.length, keyword.length) * 0.5) {
              score += (1.5 - dist * 0.3) * topic.weight;
            }
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = topic;
      }
    }

    // Normalize confidence (0 to 1 scale roughly)
    const confidence = Math.min(bestScore / 8, 1);

    if (bestMatch && confidence >= 0.3) {
      conversationContext.push(bestMatch.id);
      if (conversationContext.length > 10) conversationContext.shift();
      return { html: bestMatch.response(), confidence };
    }

    // Fallback
    return {
      html: `
        <p>Hmm, I'm not quite sure about that, but I can definitely tell you about Kumail's:</p>
        <ul>
          <li>🎓 <strong>Education & CGPA (3.55)</strong></li>
          <li>🛠️ <strong>Skills (Flutter, React, PHP, MySQL, etc.)</strong></li>
          <li>🚀 <strong>Projects (Art Store & Blood Donation App)</strong></li>
          <li>📫 <strong>Contact Details & Job Availability</strong></li>
          <li>📄 <strong>Download Resume / CV</strong></li>
          <li>🎯 <strong>Career Goals & Availability</strong></li>
        </ul>
        <p>Try clicking one of the suggested buttons above, or ask a different question! 💡</p>
      `,
      confidence: 0
    };
  }

  // Levenshtein distance for fuzzy matching
  function levenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    return matrix[b.length][a.length];
  }

  // ─── Follow-Up Suggestions Builder ───────────────────────────
  function buildFollowUps(suggestions) {
    return `
      <div class="chat-followups">
        ${suggestions.map(s => `<button class="chat-followup-btn" onclick="document.getElementById('chatbot-input').value='${s}'; document.getElementById('chatbot-input-form').dispatchEvent(new Event('submit'));">${s}</button>`).join('')}
      </div>
    `;
  }


  // ==========================================================================
  //  RESUME GENERATION & DOWNLOAD
  // ==========================================================================

  window.generateAndDownloadResume = function () {
    const resumeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Kumail Abbas — Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; background: #fff; }
    .header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 3px solid #7c3aed; }
    .header h1 { font-size: 28px; color: #7c3aed; margin-bottom: 5px; }
    .header .subtitle { font-size: 16px; color: #64748b; margin-bottom: 10px; }
    .header .contact-row { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; font-size: 13px; color: #475569; }
    .header .contact-row a { color: #7c3aed; text-decoration: none; }
    .section { margin-bottom: 24px; }
    .section h2 { font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #7c3aed; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 12px; }
    .section p, .section li { font-size: 14px; color: #334155; }
    .section ul { padding-left: 20px; }
    .section li { margin-bottom: 6px; }
    .edu-item, .project-item { margin-bottom: 14px; }
    .edu-item h3, .project-item h3 { font-size: 15px; font-weight: 600; color: #1e293b; }
    .edu-item .meta, .project-item .meta { font-size: 13px; color: #7c3aed; margin-bottom: 4px; }
    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .skills-grid div { font-size: 14px; }
    .skills-grid strong { color: #7c3aed; }
    .lang-row { display: flex; gap: 20px; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>KUMAIL ABBAS</h1>
    <div class="subtitle">Software Engineering Student | Web & Mobile Developer</div>
    <div class="contact-row">
      <span>📧 <a href="mailto:kumailabbas9246@gmail.com">kumailabbas9246@gmail.com</a></span>
      <span>📞 03069560115</span>
      <span>📍 Islamabad, Pakistan</span>
      <span>🔗 <a href="https://linkedin.com/in/kumail-abbas-909027379">LinkedIn</a></span>
      <span>🐙 <a href="https://github.com/kumailabbas9246-creator">GitHub</a></span>
    </div>
  </div>

  <div class="section">
    <h2>Professional Summary</h2>
    <p>Motivated Software Engineering student at NUML University with a strong CGPA of 3.55/4.0. Experienced in PHP/MySQL full-stack development, Flutter cross-platform mobile apps, and React. Skilled in building real-world applications with focus on performance, usability, and clean code. Seeking internship or junior developer roles in Web Development, Mobile Application Development, or AI/ML.</p>
  </div>

  <div class="section">
    <h2>Education</h2>
    <div class="edu-item">
      <h3>Bachelor of Software Engineering</h3>
      <div class="meta">NUML — National University of Modern Languages, Islamabad | 2023 – 2027</div>
      <p>CGPA: 3.55 / 4.0 — Maintained above 3.5 throughout</p>
    </div>
    <div class="edu-item">
      <h3>Intermediate (FSc)</h3>
      <div class="meta">Army Public School & College System, Okara Cantt | 2021</div>
      <p>Percentage: 67%</p>
    </div>
  </div>

  <div class="section">
    <h2>Technical Skills</h2>
    <div class="skills-grid">
      <div><strong>Languages:</strong> Java, Python, C++, C#, Dart, PHP, HTML/CSS/JS</div>
      <div><strong>Frameworks:</strong> Flutter, React, REST APIs</div>
      <div><strong>Databases:</strong> MySQL, SQLite, MongoDB</div>
      <div><strong>Tools:</strong> Git, Figma, Android Studio</div>
    </div>
  </div>

  <div class="section">
    <h2>Projects</h2>
    <div class="project-item">
      <h3>Art & Craft Handicraft Store — E-Commerce Web Application</h3>
      <div class="meta">Team Member | PHP, MySQL, HTML/CSS/JS</div>
      <ul>
        <li>Developed end-to-end e-commerce platform for traditional handcrafted products with PHP backend and MySQL database.</li>
        <li>Designed responsive UI to bridge artisans with digital customers, improving product discoverability and accessibility.</li>
      </ul>
    </div>
    <div class="project-item">
      <h3>Blood Donation Finder — Cross-Platform Mobile App</h3>
      <div class="meta">Flutter Developer | Flutter, Dart, SQLite</div>
      <ul>
        <li>Built offline-capable cross-platform mobile app using SQLite for persistent donor-patient matching without internet dependency.</li>
        <li>Implemented Haversine formula for location-based donor search within 50km radius, improving response time in medical emergencies.</li>
      </ul>
    </div>
  </div>

  <div class="section">
    <h2>Volunteer Experience</h2>
    <div class="project-item">
      <h3>Rashan Drive — Community Food Distribution</h3>
      <p>Organised food distribution for underprivileged families in Islamabad, demonstrating community leadership and civic responsibility.</p>
    </div>
  </div>

  <div class="section">
    <h2>Languages</h2>
    <div class="lang-row">
      <span>Pashto (Mother Tongue)</span> |
      <span>Urdu (Fluent)</span> |
      <span>English (Fluent)</span>
    </div>
  </div>
</body>
</html>`;

    // Create blob and trigger download
    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Open in new tab for printing, or download directly
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kumail_Abbas_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Also notify in chat
    appendBotMessage(`<p>✅ Resume downloaded! Open the HTML file and press <strong>Ctrl+P</strong> to save as PDF. 📄</p>`);
  };


  // ==========================================================================
  //  VOICE INPUT — Web Speech API
  // ==========================================================================

  let recognition = null;
  let isListening = false;

  function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (voiceMicBtn) {
        voiceMicBtn.title = 'Voice input not supported in this browser';
        voiceMicBtn.classList.add('voice-unsupported');
      }
      return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      isListening = true;
      if (voiceMicBtn) {
        voiceMicBtn.classList.add('listening');
        voiceMicBtn.title = 'Listening... Click to stop';
      }
      if (chatbotInput) {
        chatbotInput.placeholder = '🎤 Listening...';
      }
    };

    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      if (chatbotInput) {
        chatbotInput.value = transcript;
      }

      // If final result, auto-submit
      if (event.results[event.results.length - 1].isFinal) {
        setTimeout(() => {
          if (chatbotInput.value.trim()) {
            handleUserQuery(chatbotInput.value.trim());
            chatbotInput.value = '';
          }
        }, 500);
      }
    };

    recognition.onerror = (event) => {
      stopListening();
      if (event.error === 'not-allowed') {
        appendBotMessage(`<p>🎤 Microphone access denied. Please allow microphone permissions in your browser settings.</p>`);
      }
    };

    recognition.onend = () => {
      stopListening();
    };
  }

  function startListening() {
    if (!recognition) {
      appendBotMessage(`<p>🎤 Sorry, voice input is not supported in your browser. Try <strong>Google Chrome</strong> for the best experience.</p>`);
      return;
    }
    try {
      recognition.start();
    } catch (e) {
      // Already started, ignore
    }
  }

  function stopListening() {
    isListening = false;
    if (voiceMicBtn) {
      voiceMicBtn.classList.remove('listening');
      voiceMicBtn.title = 'Voice Input';
    }
    if (chatbotInput) {
      chatbotInput.placeholder = 'Type a message or question...';
    }
    try {
      if (recognition) recognition.stop();
    } catch (e) { /* ignore */ }
  }

  // Initialize
  initSpeechRecognition();

  if (voiceMicBtn) {
    voiceMicBtn.addEventListener('click', () => {
      if (isListening) {
        stopListening();
      } else {
        startListening();
      }
    });
  }

});
