/**
 * DEVOPS XAIFY — INTERACTIVE JAVASCRIPT ENGINE
 * Studio: Devops xaify (EST. 2026)
 * Contact: +91 7090381983 | devopxaif@gmail.com | @xaify.web_builds
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNav();
  initShowcaseTabs();
  initMockupInteractions();
  initSavingsCalculator();
  initDemoMenuCart();
  initFaqAccordion();
  initContactForm();
  initCopyEmail();
  initCaseStudyModal();
});

/* --------------------------------------------------------------------------
   1. STICKY HEADER & SCROLL BEHAVIOR
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-menu-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-menu-drawer .nav-link');

  if (!toggleBtn || !drawer) return;

  const toggleMenu = () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('open');
      toggleBtn.classList.add('active');
    }
  };

  toggleBtn.addEventListener('click', toggleMenu);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* --------------------------------------------------------------------------
   3. HERO SHOWCASE TABS (Cloud Kitchen vs Startup vs Split)
   -------------------------------------------------------------------------- */
function initShowcaseTabs() {
  const tabBtns = document.querySelectorAll('.showcase-tab-btn');
  const panels = document.querySelectorAll('.showcase-panel');
  const urlDisplay = document.querySelector('.browser-url-text');

  if (!tabBtns.length || !panels.length) return;

  const urlMap = {
    'cloud-kitchen': 'https://thetruffletable.kitchen/order',
    'startup': 'https://novastack.dev/early-access',
    'split': 'https://devopsxaify.studio/capabilities-split'
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`panel-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      if (urlDisplay && urlMap[targetTab]) {
        urlDisplay.textContent = urlMap[targetTab];
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. HERO LIVE MOCKUP INTERACTIONS
   -------------------------------------------------------------------------- */
function initMockupInteractions() {
  // A. Cloud Kitchen Mockup Category Filter
  const filterPills = document.querySelectorAll('.ck-filter-pill');
  const dishCards = document.querySelectorAll('.ck-grid .dish-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');

      dishCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // B. Mockup Add Dish to Bag
  const addBtns = document.querySelectorAll('.add-dish-btn');
  const countBadge = document.querySelector('.ck-cart-count');
  const totalDisplay = document.querySelector('.ck-cart-total-val');
  let currentCount = 2;
  let currentTotal = 670;

  addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const price = parseInt(btn.getAttribute('data-price') || '250', 10);
      currentCount += 1;
      currentTotal += price;

      if (countBadge) countBadge.textContent = currentCount;
      if (totalDisplay) totalDisplay.textContent = `₹${currentTotal}`;

      // Visual button feedback
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ Added';
      btn.style.backgroundColor = 'var(--burgundy)';
      btn.style.color = '#FFFFFF';

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
      }, 1200);
    });
  });

  // C. Startup Waitlist Input Simulation
  const waitlistForm = document.querySelector('.startup-waitlist-form');
  const waitlistInput = document.querySelector('.startup-input');
  const waitlistBtn = document.querySelector('.startup-btn');

  if (waitlistForm && waitlistBtn && waitlistInput) {
    waitlistBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = waitlistInput.value.trim();
      if (!val || !val.includes('@')) {
        waitlistInput.placeholder = 'Please enter a valid email';
        waitlistInput.focus();
        return;
      }

      waitlistBtn.textContent = 'Invite Sent!';
      waitlistBtn.style.backgroundColor = '#1E824C';
      waitlistInput.value = '';
      waitlistInput.placeholder = "You're #342 on the VIP waitlist!";

      setTimeout(() => {
        waitlistBtn.textContent = 'Join Waitlist';
        waitlistBtn.style.backgroundColor = '';
        waitlistInput.placeholder = 'Enter work email for early access';
      }, 3500);
    });
  }
}

/* --------------------------------------------------------------------------
   5. COMMISSION SAVINGS CALCULATOR (Cloud Kitchen 30% Fee Hook)
   -------------------------------------------------------------------------- */
function initSavingsCalculator() {
  const slider = document.getElementById('sales-slider');
  const salesDisplay = document.getElementById('sales-display');
  const monthlyLost = document.getElementById('calc-monthly-lost');
  const annualLost = document.getElementById('calc-annual-lost');
  const paybackDays = document.getElementById('calc-payback-days');

  if (!slider || !salesDisplay || !monthlyLost || !annualLost) return;

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(val);
  };

  const updateCalc = () => {
    const monthlySales = parseInt(slider.value, 10);
    // Average 3rd party commission (Swiggy / Zomato / delivery aggregators) = 28% to 32% (median 30%)
    const commissionLost = Math.round(monthlySales * 0.30);
    const annualCommissionLost = commissionLost * 12;

    salesDisplay.textContent = `₹${formatINR(monthlySales)}`;
    monthlyLost.textContent = `₹${formatINR(commissionLost)}`;
    annualLost.textContent = `₹${formatINR(annualCommissionLost)}`;

    // Calculate payback timeline:
    // A standard custom starter / growth website costs between ₹25k - ₹45k
    const avgSiteCost = 35000;
    const daysToPayback = Math.max(12, Math.round((avgSiteCost / (commissionLost / 30))));
    if (paybackDays) {
      paybackDays.textContent = `${daysToPayback} Days`;
    }
  };

  slider.addEventListener('input', updateCalc);
  updateCalc();
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE LIVE MENU DEMO & WHATSAPP CART ENGINE
   -------------------------------------------------------------------------- */
function initDemoMenuCart() {
  const addBtns = document.querySelectorAll('.demo-add-btn');
  const cartList = document.querySelector('.demo-cart-items-list');
  const totalDisplay = document.querySelector('.demo-cart-total-number');
  const emptyNote = document.querySelector('.demo-cart-empty');
  const waBubble = document.querySelector('.wa-message-preview');
  const waBubbleText = document.querySelector('.wa-bubble-content');
  const checkoutBtn = document.querySelector('.demo-wa-checkout-btn');

  if (!addBtns.length || !cartList) return;

  let cart = [];

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN').format(val);
  };

  const renderCart = () => {
    if (cart.length === 0) {
      cartList.innerHTML = '<div class="demo-cart-empty">Your demo bag is empty.<br>Click "+ Add" on any gourmet item above!</div>';
      if (totalDisplay) totalDisplay.textContent = '₹0';
      if (waBubble) waBubble.classList.remove('visible');
      if (checkoutBtn) checkoutBtn.style.opacity = '0.5';
      return;
    }

    if (checkoutBtn) checkoutBtn.style.opacity = '1';

    let total = 0;
    let listHtml = '';
    let itemsTextArr = [];

    cart.forEach((item, index) => {
      const subtotal = item.price * item.qty;
      total += subtotal;
      itemsTextArr.push(`${item.qty}x ${item.name} (₹${item.price * item.qty})`);

      listHtml += `
        <div class="demo-cart-row">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">₹${item.price} each</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="cart-qty-btn cart-minus" data-idx="${index}" style="width:20px;height:20px;border-radius:4px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;cursor:pointer;">-</button>
            <span style="font-weight:700;font-size:0.85rem;">${item.qty}</span>
            <button class="cart-qty-btn cart-plus" data-idx="${index}" style="width:20px;height:20px;border-radius:4px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;cursor:pointer;">+</button>
            <span style="font-weight:800; min-width:55px; text-align:right;">₹${subtotal}</span>
          </div>
        </div>
      `;
    });

    cartList.innerHTML = listHtml;
    if (totalDisplay) totalDisplay.textContent = `₹${formatINR(total)}`;

    // Prepare generated WhatsApp text
    const messageTemplate = `Hi! I want to place an order from your direct menu:%0A%0A` +
      itemsTextArr.map(i => `• ${i}`).join('%0A') +
      `%0A%0A*Total Order:* ₹${formatINR(total)}%0A*Delivery Address:* [Enter address]%0A*Payment:* UPI / Cash on Delivery`;

    if (waBubble && waBubbleText) {
      waBubble.classList.add('visible');
      waBubbleText.innerHTML = `<strong>Auto-Generated WhatsApp Order Message:</strong><br>` +
        `"Hi! I want to place an order from your direct menu:<br>` +
        itemsTextArr.map(i => `• ${i}`).join('<br>') +
        `<br><strong>Total Order:</strong> ₹${formatINR(total)}<br><strong>Delivery Address:</strong> [Client fills address]"`;
    }

    if (checkoutBtn) {
      checkoutBtn.setAttribute('href', `https://wa.me/917090381983?text=${messageTemplate}`);
    }

    // Attach listeners for plus/minus
    document.querySelectorAll('.cart-minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (cart[idx].qty > 1) {
          cart[idx].qty -= 1;
        } else {
          cart.splice(idx, 1);
        }
        renderCart();
      });
    });

    document.querySelectorAll('.cart-plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        cart[idx].qty += 1;
        renderCart();
      });
    });
  };

  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = parseInt(btn.getAttribute('data-price'), 10);

      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();
    });
  });

  // Default seed item so it's not empty on load
  cart.push({ name: 'Smoked Sourdough Artisanal Loaf', price: 260, qty: 1 });
  cart.push({ name: 'Truffle Mushroom Melt', price: 380, qty: 1 });
  renderCart();
}

/* --------------------------------------------------------------------------
   7. ACCORDION FAQ
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all others for sleek accordion
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. CONTACT FORM & WHATSAPP BRIEF GENERATOR
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('project-inquiry-form');
  const waDirectBtn = document.getElementById('send-wa-brief-btn');
  const feedbackMsg = document.querySelector('.form-feedback-msg');

  if (!form) return;

  const buildWhatsAppBriefUrl = () => {
    const name = document.getElementById('client-name')?.value.trim() || 'Undisclosed';
    const bizName = document.getElementById('client-biz-name')?.value.trim() || 'My Business';
    const bizType = document.getElementById('client-biz-type')?.value || 'Startup / Food Venture';
    const contact = document.getElementById('client-contact')?.value.trim() || 'WhatsApp / Email';
    const budget = document.getElementById('client-budget')?.value || 'Growth Tier';
    const brief = document.getElementById('client-brief')?.value.trim() || 'Looking to discuss a custom web build.';

    const message = 
      `*NEW PROJECT BRIEF — Devops xaify*%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Business:* ${encodeURIComponent(bizName)}%0A` +
      `*Type:* ${encodeURIComponent(bizType)}%0A` +
      `*Contact:* ${encodeURIComponent(contact)}%0A` +
      `*Package / Budget:* ${encodeURIComponent(budget)}%0A%0A` +
      `*Project Scope:*%0A${encodeURIComponent(brief)}%0A%0A` +
      `_Sent via devopsxaify.studio inquiry portal_`;

    return `https://wa.me/917090381983?text=${message}`;
  };

  // WhatsApp 1-tap Send Button
  if (waDirectBtn) {
    waDirectBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const waUrl = buildWhatsAppBriefUrl();
      window.open(waUrl, '_blank');
    });
  }

  // Standard Form Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('client-name')?.value.trim();
    if (!name) {
      alert('Please provide your name');
      return;
    }

    if (feedbackMsg) {
      feedbackMsg.classList.add('success');
      feedbackMsg.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry has been logged. We will review your brief and reply via WhatsApp or email within 4 hours.`;
    }

    // Auto trigger WhatsApp preview option
    setTimeout(() => {
      const waUrl = buildWhatsAppBriefUrl();
      const openWhatsApp = confirm("Would you also like to send this project brief directly to Zaify's WhatsApp for instant response?");
      if (openWhatsApp) {
        window.open(waUrl, '_blank');
      }
    }, 600);

    form.reset();
  });
}

/* --------------------------------------------------------------------------
   9. ONE-CLICK EMAIL COPY TOOLTIP
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.querySelector('.copy-email-btn');
  const toast = document.querySelector('.copy-toast');
  const emailToCopy = 'devopxaif@gmail.com';

  if (!copyBtn) return;

  copyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(emailToCopy).then(() => {
      if (toast) {
        toast.textContent = `Copied ${emailToCopy} to clipboard!`;
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3000);
      }
    }).catch(err => {
      window.location.href = `mailto:${emailToCopy}`;
    });
  });
}

/* --------------------------------------------------------------------------
   10. INTERACTIVE CASE STUDY PREVIEW MODAL
   -------------------------------------------------------------------------- */
function initCaseStudyModal() {
  const modalOverlay = document.querySelector('.case-modal-overlay');
  const closeBtn = document.querySelector('.modal-close-btn');
  const caseButtons = document.querySelectorAll('.open-case-study');
  const modalContentContainer = document.querySelector('.case-modal-dynamic-content');

  if (!modalOverlay || !closeBtn) return;

  const caseData = {
    'cloud-kitchen': {
      title: 'The Truffle Table — Artisanal Cloud Kitchen & Gourmet Bakery',
      category: 'Food & Beverage • D2C Cloud Kitchen',
      clientSummary: 'A boutique patisserie and gourmet artisanal kitchen tired of paying ₹45,000/month in aggregator commissions on Zomato and Swiggy.',
      solution: 'We built a bespoke, zero-bloat digital storefront featuring high-res sensory photography, dynamic dietary badges, and a custom 1-tap WhatsApp cart checkout.',
      results: [
        '42% increase in repeat orders placed directly with the kitchen',
        'Over ₹1,20,000 saved in 3rd party commission cuts in the first 90 days',
        'Zero app download required by end-customers',
        'Load speed: 0.94s on 4G mobile devices'
      ],
      techStack: 'HTML5 Semantic Architecture, CSS Grid / Flexbox, Vanilla JS WhatsApp Cart Generator, Cloudflare Static CDN Edge Hosting.'
    },
    'startup': {
      title: 'NovaStack AI — Next-Gen Cloud Function Launchpad',
      category: 'SaaS • Early-Stage Tech Venture',
      clientSummary: 'A developer infrastructure seed startup needing a high-credibility, ultra-fast launch landing page to secure early adopter beta signups and VC attention.',
      solution: 'Designed a minimalist, high-contrast dark-mode launchpad with interactive syntax code previews, real-time latency counters, and waitlist automation.',
      results: [
        '24.8% conversion rate from organic LinkedIn and Twitter founder traffic',
        'Sub-0.8s time-to-interactive score across all global regions',
        '1,400+ qualified developer waitlist signups in the first 14 days',
        'Perfect 100/100 Lighthouse Performance score'
      ],
      techStack: 'Static Edge Deployment, Semantic HTML5, CSS Micro-Interactions, Zero-Dependency JS Form Funnel.'
    },
    'service': {
      title: 'Atelier Vane — Editorial Interior Architecture & Bespoke Design',
      category: 'Boutique Service • Editorial Portfolio',
      clientSummary: 'An upscale interior architecture firm wanting to reflect their tactile craftsmanship and replace an uninspired, generic agency template.',
      solution: 'An editorial, publication-style portfolio website utilizing warm ivory tones, serif typographic hierarchy, and a direct consultation booking flow.',
      results: [
        '3.2x increase in high-ticket project consultation inquiries',
        'Featured in independent design publication roundups',
        'Client quote: "Clients take us seriously before we even step into the first discovery meeting."'
      ],
      techStack: 'Editorial Typography Pairing, Responsive Image Srcsets, Micro-Transitions, WhatsApp Direct Studio Booking.'
    }
  };

  const openModal = (caseId) => {
    const data = caseData[caseId];
    if (!data || !modalContentContainer) return;

    modalContentContainer.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span class="eyebrow-tag" style="margin-bottom: 10px;">${data.category}</span>
        <h2 style="font-family: var(--font-headline); font-size: 1.85rem; color: var(--charcoal); margin-bottom: 8px;">${data.title}</h2>
      </div>

      <div style="background-color: var(--bg-ivory); border: 1px solid var(--border-hairline); border-radius: var(--radius-md); padding: 20px; margin-bottom: 24px;">
        <h4 style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--burgundy); margin-bottom: 6px;">The Challenge</h4>
        <p style="font-size: 0.92rem; color: var(--charcoal-soft); line-height: 1.55;">${data.clientSummary}</p>
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--charcoal); margin-bottom: 8px;">The Devops xaify Architecture</h4>
        <p style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.6;">${data.solution}</p>
      </div>

      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--burgundy); margin-bottom: 12px;">Measurable Impact</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
          ${data.results.map(r => `
            <li style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; color: var(--charcoal-soft);">
              <span style="color: var(--burgundy); font-weight: bold;">✓</span> ${r}
            </li>
          `).join('')}
        </ul>
      </div>

      <div style="background-color: #FAF8F5; border-radius: var(--radius-sm); padding: 14px 18px; border: 1px dashed var(--border-hairline); margin-bottom: 28px; font-size: 0.84rem; color: var(--text-muted);">
        <strong>Tech Stack Intent:</strong> ${data.techStack}
      </div>

      <div style="display: flex; gap: 14px; flex-wrap: wrap;">
        <a href="https://wa.me/917090381983?text=Hi%20Zaify,%20I%20saw%20the%20${encodeURIComponent(data.title)}%20case%20study%20and%20want%20a%20similar%20build." target="_blank" class="btn btn-primary" style="flex: 1;">
          Build Similar Architecture for My Business
        </a>
        <button class="btn btn-secondary modal-inner-close-btn" style="flex: 0 0 auto;">Close</button>
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    const innerClose = modalContentContainer.querySelector('.modal-inner-close-btn');
    if (innerClose) {
      innerClose.addEventListener('click', closeModal);
    }
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  caseButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const caseId = btn.getAttribute('data-case');
      openModal(caseId);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}
