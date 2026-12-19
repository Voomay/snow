document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '27827411726';

  // --------------------------------------------------------------------------
  // 1. Mobile Slide-Out Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  const navBackdrop = document.getElementById('navBackdrop');
  const mobileNavClose = document.getElementById('mobileNavClose');

  const setDrawerOpen = (open) => {
    if (!mainNav) return;
    mainNav.classList.toggle('open', open);
    if (navBackdrop) {
      navBackdrop.hidden = !open;
      requestAnimationFrame(() => navBackdrop.classList.toggle('open', open));
    }
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => setDrawerOpen(!mainNav.classList.contains('open')));
    if (mobileNavClose) mobileNavClose.addEventListener('click', () => setDrawerOpen(false));
    if (navBackdrop) navBackdrop.addEventListener('click', () => setDrawerOpen(false));

    mainNav.querySelectorAll('.nav-link, .mobile-nav-cta').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        setDrawerOpen(false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. Active Navigation Link Highlight on Scroll
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  };

  // Scroll-spy only on the one-page home layout; sub-pages keep their fixed active link
  if (document.body.dataset.page === 'home') {
    window.addEventListener('scroll', updateActiveNav, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 3. Hero Carousel Dots & Dynamic Rotating Last Word
  // --------------------------------------------------------------------------
  const heroRotator = document.getElementById('heroRotator');
  if (heroRotator) {
    const rotatingWords = [
      { word: 'laundry.', color: '#148f94' },
      { word: 'freshness.', color: '#0ea5e9' },
      { word: 'care.', color: '#e91e4f' },
      { word: 'convenience.', color: '#933f96' },
      { word: 'confidence.', color: '#148f94' }
    ];
    let wordIdx = 0;

    setInterval(() => {
      heroRotator.classList.add('is-exiting');
      setTimeout(() => {
        wordIdx = (wordIdx + 1) % rotatingWords.length;
        heroRotator.textContent = rotatingWords[wordIdx].word;
        heroRotator.style.color = rotatingWords[wordIdx].color;
        heroRotator.classList.remove('is-exiting');
        heroRotator.classList.add('is-entering');
        void heroRotator.offsetWidth;
        heroRotator.classList.remove('is-entering');
      }, 320);
    }, 2600);
  }

  const dots = document.querySelectorAll('.hero-dots .dot');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroSlides = [
    'Snow White Laundry Services is your trusted laundry partner in Diep River — delivering clean clothes, personal care, and community connection.',
    'From everyday wash, dry & fold to delicate bedding and shoe care — we bring fresh, crisp results right to your doorstep.',
    'Proudly serving Diep River homes, families, and local businesses with reliable turnaround and personal attention.'
  ];

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      dots.forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      if (heroSubtitle && heroSlides[idx]) {
        heroSubtitle.textContent = heroSlides[idx];
      }
    });
  });

  // --------------------------------------------------------------------------
  // 4. Scroll Reveal Interactivity
  // --------------------------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.feature-item, .about-image-wrap, .about-content, .service-card, .step-item, .why-item, .review-card, .blog-card, .contact-info, .contact-form-card, .contact-map-card, .story-image, .story-content, .value-item, .mission-card, .cp-details li, .findus-content'
  );

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    if (el.classList.contains('service-card') || el.classList.contains('feature-item') || el.classList.contains('why-item')) {
      el.style.transitionDelay = `${(index % 6) * 65}ms`;
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // 5. Realistic Floating Soap Bubbles + Web Audio Pop Sound
  // --------------------------------------------------------------------------
  let audioCtx = null;
  const playBubblePopSound = (sizePx = 40) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const baseFreq = sizePx > 45 ? 360 : 540;

      // Short resonant pitch-up pop
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.4, now + 0.055);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  };

  const bubbleColors = [
    { color: 'rgba(253, 232, 28, 0.86)', deep: 'rgba(229, 198, 0, 0.92)', glow: 'rgba(253, 232, 28, 0.35)' },   // Yellow
    { color: 'rgba(233, 30, 79, 0.85)', deep: 'rgba(194, 18, 60, 0.92)', glow: 'rgba(233, 30, 79, 0.35)' },     // Coral Pink
    { color: 'rgba(147, 63, 150, 0.85)', deep: 'rgba(112, 38, 115, 0.92)', glow: 'rgba(147, 63, 150, 0.35)' },  // Purple
    { color: 'rgba(149, 214, 67, 0.86)', deep: 'rgba(115, 182, 35, 0.92)', glow: 'rgba(149, 214, 67, 0.35)' },  // Lime Green
    { color: 'rgba(76, 201, 211, 0.86)', deep: 'rgba(32, 162, 173, 0.92)', glow: 'rgba(76, 201, 211, 0.35)' },  // Cyan
    { color: 'rgba(240, 21, 152, 0.85)', deep: 'rgba(196, 12, 120, 0.92)', glow: 'rgba(240, 21, 152, 0.35)' },  // Magenta
    { color: 'rgba(238, 50, 36, 0.85)', deep: 'rgba(196, 28, 16, 0.92)', glow: 'rgba(238, 50, 36, 0.35)' },     // Red
    { color: 'rgba(255, 194, 34, 0.86)', deep: 'rgba(224, 155, 8, 0.92)', glow: 'rgba(255, 194, 34, 0.35)' },   // Golden Amber
    { color: 'rgba(14, 165, 233, 0.86)', deep: 'rgba(2, 126, 186, 0.92)', glow: 'rgba(14, 165, 233, 0.35)' }    // Sky Blue
  ];

  const bubbleLayer = document.getElementById('bubbleLayer');
  const spawnBubble = (initial = false) => {
    if (!bubbleLayer) return;
    const bubble = document.createElement('div');
    bubble.className = 'soap-bubble';

    const palette = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    const size = Math.round(22 + Math.random() * 52); // 22px to 74px (small & big)
    const leftPct = (Math.random() * 94 + 3).toFixed(1);
    const duration = (11 + Math.random() * 11).toFixed(1);
    const sway = Math.round((Math.random() - 0.5) * 70);
    const delay = initial ? -(Math.random() * 10).toFixed(1) : 0;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${leftPct}%`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.animationDelay = `${delay}s`;
    bubble.style.setProperty('--sway', `${sway}px`);
    bubble.style.setProperty('--bubble-color', palette.color);
    bubble.style.setProperty('--bubble-deep', palette.deep);
    bubble.style.setProperty('--bubble-glow', palette.glow);

    bubble.addEventListener('click', (e) => {
      e.stopPropagation();
      if (bubble.classList.contains('wiggling') || bubble.classList.contains('popping')) return;
      const rect = bubble.getBoundingClientRect();
      bubble.classList.add('wiggling');
      setTimeout(() => {
        bubble.classList.remove('wiggling');
        bubble.classList.add('popping');
        playBubblePopSound(size);

        // Visual pop burst ring
        const ring = document.createElement('div');
        ring.className = 'bubble-burst-ring';
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.left = `${rect.left + rect.width / 2}px`;
        ring.style.top = `${rect.top + rect.height / 2}px`;
        ring.style.setProperty('--burst-color', palette.color);
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 380);

        setTimeout(() => {
          bubble.remove();
          spawnBubble(false);
        }, 280);
      }, 170);
    });

    bubbleLayer.appendChild(bubble);
  };

  for (let i = 0; i < 4; i++) {
    spawnBubble(true);
  }

  // --------------------------------------------------------------------------
  // 6. Book a Service Modal ("When would you like to come in?")
  // --------------------------------------------------------------------------
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingBtn = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingDate = document.getElementById('bookingDate');
  const bookingStatus = document.getElementById('bookingStatus');
  const bookViaWhatsapp = document.getElementById('bookViaWhatsapp');

  if (bookingDate) {
    const today = new Date().toISOString().split('T')[0];
    bookingDate.min = today;
    bookingDate.value = today;
  }

  const openModal = () => {
    if (!bookingModal) return;
    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-booking-modal').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  if (closeBookingBtn) closeBookingBtn.addEventListener('click', closeModal);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeModal();
    });
  }

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateVal = bookingForm.elements['date'].value;
      const timeVal = bookingForm.elements['time'].value;
      const serviceVal = bookingForm.elements['service'].value;
      const nameVal = bookingForm.elements['name'].value.trim();
      const phoneVal = bookingForm.elements['phone'].value.trim();

      if (!dateVal || !timeVal || !nameVal || !phoneVal) {
        bookingStatus.textContent = 'Please complete your date, time slot, name, and phone number.';
        bookingStatus.className = 'form-status error';
        return;
      }

      bookingStatus.textContent = `Booked! We'll see you on ${dateVal} (${timeVal}) for ${serviceVal}, ${nameVal}.`;
      bookingStatus.className = 'form-status success';
    });
  }

  if (bookViaWhatsapp && bookingForm) {
    bookViaWhatsapp.addEventListener('click', () => {
      const dateVal = bookingForm.elements['date'].value || 'soon';
      const timeVal = bookingForm.elements['time'].value || 'anytime';
      const serviceVal = bookingForm.elements['service'].value || 'Laundry Service';
      const nameVal = bookingForm.elements['name'].value.trim() || 'a customer';
      const msg = `Hi Snow White Laundry Services! I'm ${nameVal} and I'd like to come in on ${dateVal} (${timeVal}) for ${serviceVal}.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // --------------------------------------------------------------------------
  // 7. Contact Section Form Handling
  // --------------------------------------------------------------------------
  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  if (quoteForm && formStatus) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = quoteForm.elements['name'].value.trim();
      const phone = quoteForm.elements['phone'].value.trim();
      const email = quoteForm.elements['email'].value.trim();
      const service = quoteForm.elements['service'].value;

      if (!name || !phone || !email || !service) {
        formStatus.textContent = 'Please fill in your name, phone, email, and select a service.';
        formStatus.className = 'form-status error';
        return;
      }

      formStatus.textContent = `Thank you, ${name}! Your ${service} enquiry has been received. We will contact you shortly.`;
      formStatus.className = 'form-status success';
      quoteForm.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 8. AI Assistant Widget (FAQs + Chat + WhatsApp Handoff)
  // --------------------------------------------------------------------------
  const aiToggle = document.getElementById('aiToggle');
  const aiPanel = document.getElementById('aiPanel');
  const aiClose = document.getElementById('aiClose');
  const aiMessages = document.getElementById('aiMessages');
  const aiForm = document.getElementById('aiForm');
  const aiInput = document.getElementById('aiInput');
  const aiWaHandoff = document.getElementById('aiWaHandoff');

  const toggleAiPanel = (open) => {
    if (!aiPanel || !aiToggle) return;
    aiPanel.hidden = !open;
    aiToggle.setAttribute('aria-expanded', String(open));
    if (open && aiInput) aiInput.focus();
  };

  if (aiToggle && aiPanel) {
    aiToggle.addEventListener('click', () => {
      sessionStorage.setItem('sw_help_interacted', '1');
      toggleAiPanel(aiPanel.hidden);
    });

    // Alternate floating button label between "Need Help" and "Book Our Service"
    const aiLabel = aiToggle.querySelector('span');
    if (aiLabel) {
      let showBook = false;
      setInterval(() => {
        showBook = !showBook;
        aiLabel.textContent = showBook ? 'Book Our Service' : 'Need Help';
      }, 3500);
    }
  }

  const aiBookBtn = document.getElementById('aiBookBtn');
  if (aiBookBtn) {
    aiBookBtn.addEventListener('click', () => {
      toggleAiPanel(false);
      openModal();
    });
  }
  if (aiClose) {
    aiClose.addEventListener('click', () => {
      sessionStorage.setItem('sw_help_interacted', '1');
      toggleAiPanel(false);
    });
  }

  // Gentle auto pop-up on first visit in session
  if (aiPanel && !sessionStorage.getItem('sw_help_interacted')) {
    setTimeout(() => {
      if (!sessionStorage.getItem('sw_help_interacted') && aiPanel.hidden && (!bookingModal || bookingModal.hidden)) {
        toggleAiPanel(true);
      }
    }, 3500);
  }

  const getAiReply = (query) => {
    const q = query.toLowerCase();
    if (q.includes('hour') || q.includes('open') || q.includes('time') || q.includes('close')) {
      return 'We are open Monday to Friday from 07:30 to 18:00, and Saturday from 08:00 to 15:00 (closed Sundays & Public Holidays).';
    }
    if (q.includes('where') || q.includes('locat') || q.includes('address') || q.includes('diep river')) {
      return 'We are located at 185 Main Road, Diep River, Cape Town! Call us on 082 741 1726 / 021 713 3045 or tap "WhatsApp" below.';
    }
    if (q.includes('shoe') || q.includes('duvet') || q.includes('bedding') || q.includes('linen')) {
      return 'Yes! We offer dedicated Shoe Cleaning to refresh your sneakers, plus Bedding & Linen care for duvets, sheets, and pillowcases.';
    }
    if (q.includes('service') || q.includes('offer') || q.includes('wash') || q.includes('iron')) {
      return 'We offer Wash, Dry & Fold, Wash & Iron, Bedding & Linen, Towels & Bulk Laundry, Shoe Cleaning, and Special Requests.';
    }
    if (q.includes('book') || q.includes('drop') || q.includes('quote') || q.includes('price')) {
      return 'You can click "Book a Service" at the top to pick your drop-off date & time, or chat directly with our team on WhatsApp below!';
    }
    return 'Thanks for your question! For a personalised quote or quick help, tap "Continue on WhatsApp" below and our Diep River team will assist you right away.';
  };

  const appendAiMessage = (text, sender) => {
    if (!aiMessages) return;
    const msg = document.createElement('div');
    msg.className = `ai-msg ${sender}`;
    msg.textContent = text;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  };

  const handleAiQuestion = (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    appendAiMessage(trimmed, 'user');
    if (aiWaHandoff) {
      const waText = `Hi Snow White Laundry Services, I asked your website assistant: "${trimmed}"`;
      aiWaHandoff.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    }
    setTimeout(() => {
      appendAiMessage(getAiReply(trimmed), 'bot');
    }, 260);
  };

  document.querySelectorAll('.faq-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-q') || chip.textContent;
      handleAiQuestion(q);
    });
  });

  if (aiForm && aiInput) {
    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleAiQuestion(aiInput.value);
      aiInput.value = '';
    });
  }

  // --------------------------------------------------------------------------
  // 9. Blog Article Reader Modal (6 Popular Laundry Guides)
  // --------------------------------------------------------------------------
  const blogArticles = [
    {
      tag: 'Why Snow White',
      title: 'Why Busy Families & Businesses Choose Snow White Laundry',
      meta: '3 min read • Diep River Guide',
      body: `<p>Laundry is one of those chores that never really ends — sorting, pre-treating, washing, drying, folding, and ironing can easily eat up 4 to 6 hours of your weekend.</p>
        <ul>
          <li><strong>Consistent fabric care:</strong> We separate whites, darks, delicates, and bulk towels so colours stay vibrant and fabrics last longer.</li>
          <li><strong>Commercial-grade hygiene:</strong> High-efficiency machines and quality detergents lift deep-set odours and bacteria without harsh residue.</li>
          <li><strong>Built for Diep River:</strong> Whether you are a busy household, guesthouse, salon, or sports team, our drop-off and collection workflow fits your schedule.</li>
        </ul>
        <p>More than just laundry — we give you back time for family, work, and what matters most.</p>`
    },
    {
      tag: 'Stain Tips',
      title: 'The Golden Rules of Stain Removal: Blot, Don\'t Rub',
      meta: '4 min read • Stain Removal',
      body: `<p>When a spill happens, what you do in the first 60 seconds determines whether the garment is saved or permanently marked.</p>
        <ul>
          <li><strong>Blot, never rub:</strong> Pressing gently with a clean cloth lifts liquid out. Rubbing frays fibres and drives pigment deeper into the weave.</li>
          <li><strong>Avoid heat until the stain is gone:</strong> Never put a stained item into a tumble dryer or under an iron. Heat sets protein and tannin stains permanently.</li>
          <li><strong>Read the care label first:</strong> Always check water-temperature and bleach symbols before applying home remedies.</li>
        </ul>
        <p>Unsure about a delicate shirt or dress? Drop it off at Snow White Laundry Services before heat-drying so we can treat it safely.</p>`
    },
    {
      tag: 'Stain Guide',
      title: 'Cold vs. Hot Water: Treating Blood, Grease, Coffee & Red Wine',
      meta: '4 min read • Fabric Science',
      body: `<p>Not all stains are chemically the same — using hot water on the wrong spill can lock it in for good.</p>
        <ul>
          <li><strong>Protein stains (blood, sweat, dairy, grass):</strong> Always use <strong>cold water</strong>. Hot water cooks proteins into the fibres.</li>
          <li><strong>Oil &amp; grease (cooking oil, butter, makeup):</strong> Dab neat dishwashing liquid onto the spot for 15 minutes to break down the oil before washing.</li>
          <li><strong>Tannins (coffee, tea, red wine):</strong> Blot immediately, sprinkle table salt to absorb moisture, and flush with cold water from the back of the fabric.</li>
        </ul>`
    },
    {
      tag: 'Laundry Hacks',
      title: 'The Detergent Trap: Why Less Soap Gets Clothes Cleaner',
      meta: '3 min read • Pro Advice',
      body: `<p>One of the biggest laundry myths is that extra detergent makes clothes fresher. In reality, overdosing creates a sticky film that traps dirt and dulls whites.</p>
        <ul>
          <li>Stick strictly to the recommended measurement line for your load size.</li>
          <li>Choose <strong>enzyme-based detergents</strong> (with protease and amylase) to break down food, sweat, and everyday grime at lower temperatures.</li>
          <li>Skip fabric softener on gym activewear and microfibre towels — it coats fibres and reduces absorbency.</li>
        </ul>`
    },
    {
      tag: 'Fabric Care',
      title: '5-Pile Sorting & Mesh Bags: Make Your Clothes Last Longer',
      meta: '4 min read • Wardrobe Care',
      body: `<p>Sorting only into "lights and darks" often causes colour transfer and premature pilling. Professional laundries sort into five clear categories:</p>
        <ul>
          <li><strong>Crisp Whites</strong> (kept bright on their own)</li>
          <li><strong>Blacks &amp; Charcoals</strong> (washed cool to prevent fading)</li>
          <li><strong>Cool Colours</strong> (blues, greens, purples, greys)</li>
          <li><strong>Warm Colours</strong> (reds, oranges, yellows)</li>
          <li><strong>Delicates &amp; Activewear</strong> (protected inside mesh laundry bags so knits and straps never stretch or snag)</li>
        </ul>`
    },
    {
      tag: 'Specialty Care',
      title: 'Keeping White Sneakers, Duvets & Towels Fresh Year-Round',
      meta: '3 min read • Specialty Care',
      body: `<p>Bulky bedding and footwear are tough on home washing machines — and home machines often leave duvets clumped or sneakers scuffed.</p>
        <ul>
          <li><strong>Duvets &amp; Linen:</strong> Commercial drums give heavy duvets room to rinse thoroughly and dry evenly so filling stays lofty.</li>
          <li><strong>White Sneakers:</strong> Gentle surface cleaning and proper air-drying restore brightness without warping soles or yellowing glue.</li>
          <li><strong>Towels:</strong> Avoid fabric softener buildup so towels stay fluffy and absorbent wash after wash.</li>
        </ul>`
    }
  ];

  const blogModal = document.getElementById('blogModal');
  const closeBlogModal = document.getElementById('closeBlogModal');
  const blogModalTag = document.getElementById('blogModalTag');
  const blogModalTitle = document.getElementById('blogModalTitle');
  const blogModalMeta = document.getElementById('blogModalMeta');
  const blogModalBody = document.getElementById('blogModalBody');
  const blogBookBtn = document.getElementById('blogBookBtn');

  document.querySelectorAll('.blog-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-blog'));
      const article = blogArticles[idx];
      if (!article || !blogModal) return;
      if (blogModalTag) blogModalTag.textContent = article.tag;
      if (blogModalTitle) blogModalTitle.textContent = article.title;
      if (blogModalMeta) blogModalMeta.textContent = article.meta;
      if (blogModalBody) blogModalBody.innerHTML = article.body;
      blogModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  const closeBlog = () => {
    if (!blogModal) return;
    blogModal.hidden = true;
    document.body.style.overflow = '';
  };

  if (closeBlogModal) closeBlogModal.addEventListener('click', closeBlog);
  if (blogModal) {
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) closeBlog();
    });
  }
  if (blogBookBtn) {
    blogBookBtn.addEventListener('click', () => {
      closeBlog();
      openModal();
    });
  }

  // --------------------------------------------------------------------------
  // 10. Dedicated Blog Listing (blog.html) & Single Post Page (post.html)
  // --------------------------------------------------------------------------
  const posts = window.SNOW_BLOG_POSTS || [];
  const createBlogCardHTML = (post) => `
    <article class="blog-card">
      <a href="post.html?slug=${encodeURIComponent(post.slug)}" class="blog-img-wrap">
        <img src="${post.image}" alt="${post.imageAlt}" />
        <span class="blog-tag">${post.tag}</span>
      </a>
      <div class="blog-body">
        <span class="blog-meta">${post.meta}</span>
        <h3><a href="post.html?slug=${encodeURIComponent(post.slug)}">${post.title}</a></h3>
        <p>${post.excerpt}</p>
        <a href="post.html?slug=${encodeURIComponent(post.slug)}" class="blog-read-btn">Read Article &rarr;</a>
      </div>
    </article>
  `;

  const allBlogsGrid = document.getElementById('allBlogsGrid');
  if (allBlogsGrid && posts.length) {
    allBlogsGrid.innerHTML = posts.map(createBlogCardHTML).join('');
  }

  if (document.body.dataset.page === 'post' && posts.length) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const current = posts.find((p) => p.slug === slug) || posts[0];

    document.title = `${current.title} | Snow White Laundry Services`;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText('postBreadcrumbTag', current.tag);
    setText('postTag', current.tag);
    setText('postTitle', current.title);
    setText('postMeta', current.meta);

    const heroImg = document.getElementById('postHeroImg');
    if (heroImg) {
      heroImg.src = current.image;
      heroImg.alt = current.imageAlt;
    }

    const secondImg = document.getElementById('postSecondImg');
    const secondCap = document.getElementById('postSecondCaption');
    if (secondImg) {
      secondImg.src = current.secondImage;
      secondImg.alt = current.secondImageAlt;
    }
    if (secondCap) secondCap.textContent = current.secondImageAlt;

    // Split article HTML cleanly around the 2nd <h2> so the second photo sits mid-article
    const parts = current.content.split('<h2>');
    const topEl = document.getElementById('postBodyTop');
    const botEl = document.getElementById('postBodyBottom');
    if (parts.length > 3 && topEl && botEl) {
      const splitAt = Math.ceil(parts.length / 2);
      topEl.innerHTML = parts.slice(0, splitAt).join('<h2>');
      botEl.innerHTML = '<h2>' + parts.slice(splitAt).join('<h2>');
    } else if (topEl) {
      topEl.innerHTML = current.content;
    }

    // Share buttons
    const shareUrl = window.location.href;
    const shareText = `${current.title} — Snow White Laundry Services`;
    const waShare = document.getElementById('shareWhatsapp');
    const fbShare = document.getElementById('shareFacebook');
    const xShare = document.getElementById('shareTwitter');
    const copyBtn = document.getElementById('shareCopyBtn');

    if (waShare) waShare.href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    if (fbShare) fbShare.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    if (xShare) xShare.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(shareUrl);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy Link'), 1800);
      });
    }

    const relatedGrid = document.getElementById('relatedBlogsGrid');
    if (relatedGrid) {
      const related = posts.filter((p) => p.slug !== current.slug).slice(0, 4);
      relatedGrid.innerHTML = related
        .map(
          (p) => `
          <a href="post.html?slug=${encodeURIComponent(p.slug)}" class="rec-post-item">
            <img src="${p.image}" alt="${p.imageAlt}" />
            <div class="rec-post-info">
              <span class="rec-post-tag">${p.tag}</span>
              <h3>${p.title}</h3>
              <span class="rec-post-meta">${p.meta.split('•')[0].trim()}</span>
            </div>
          </a>
        `
        )
        .join('');
    }
  }
});
