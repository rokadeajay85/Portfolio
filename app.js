const CASE_STUDIES = [
  {
    id: 'offpage-backlink-authority',
    title: 'PatSeer Off-Page SEO & Domain Authority Growth',
    brand: 'PatSeer · B2B Patent Intelligence',
    category: 'Off-Page SEO',
    timeframe: 'Aug 2024 – Present',
    headlineResult: 'Promoted to Associate in 3 Months via Organic Visibility Growth',
    summary:
      'Executed structured off-page SEO campaigns and quality backlink acquisition to lift domain authority, earning rapid promotion from probation to Digital Marketing Associate.',
    challenge:
      'Needed consistent, high-quality backlink acquisition and metadata alignment to improve competitive B2B search rankings and strengthen organic visibility.',
    execution: [
      'Executed off-page SEO link-building strategies focused on high-quality backlink placements and directory submissions.',
      'Optimized metadata and anchor text across target service and resource pages.',
      'Monitored domain authority progress and backlink impact in SEMrush and Google Analytics.'
    ],
    outcomes: [
      'Progressed from probation to Digital Marketing Associate within three months due to measurable visibility and engagement performance.',
      'Strengthened domain authority and organic keyword visibility for PatSeer core pages.',
      'Established repeatable off-page SEO and keyword-monitoring workflows.'
    ],
    tools: ['SEMrush', 'Google Analytics', 'Off-Page SEO', 'Anchor Text Optimization']
  },
  {
    id: 'onpage-content-analytics',
    title: 'SEO Content Structuring & Organic Traffic Monitoring',
    brand: 'PatSeer · Blog & Website Content',
    category: 'On-Page & Analytics',
    timeframe: 'Nov 2024 – Present',
    headlineResult: 'Aligned Metadata, Page Structure & Keyword Tracking',
    summary:
      'Collaborated on SEO content production by optimizing metadata, anchor text, and page structure while tracking organic traffic and rankings in SEMrush and Google Analytics.',
    challenge:
      'Blog articles and website service pages required disciplined on-page SEO hierarchy and ongoing rank tracking to capture relevant organic search demand.',
    execution: [
      'Audited keyword ranking movements and organic landing-page traffic trends via SEMrush and Google Analytics.',
      'Refined title metadata, internal anchor text, and semantic page structure for blogs and core website content.',
      'Aligned technical and on-page SEO updates with editorial publishing schedules.'
    ],
    outcomes: [
      'Delivered search-ready blog and service page templates with clear metadata and internal link structure.',
      'Created continuous visibility into organic keyword performance and traffic growth.',
      'Bridged content teams and technical SEO requirements smoothly.'
    ],
    tools: ['SEMrush', 'Google Analytics', 'On-Page SEO', 'Technical SEO']
  },
  {
    id: 'wordpress-utm-bitly-ops',
    title: 'WordPress Campaign Pages & UTM / Bitly Attribution',
    brand: 'PatSeer · Multi-Channel Campaigns',
    category: 'WordPress & UTM',
    timeframe: 'Aug 2024 – Present',
    headlineResult: 'End-to-End Landing Pages + Cross-Platform URL Tracking',
    summary:
      'Built campaign and service landing pages using WordPress Website Builder, instrumented UTM parameters and custom Bitly links, and coordinated sprints in Jira.',
    challenge:
      'Email, paid ad, and social campaigns needed dedicated landing pages and clean attribution links so user engagement could be analyzed across platforms.',
    execution: [
      'Built and updated campaign and service landing pages directly in the WordPress website builder.',
      'Created standardized UTM parameters via UTM Builder for email, ad, and social campaigns.',
      'Shortened, customized, and monitored campaign URLs via Bitly while managing sprints with design and development teams in Jira.'
    ],
    outcomes: [
      'Accelerated landing page turnaround for marketing campaigns and product service pages.',
      'Enabled unified engagement tracking across email, paid ads, and social touchpoints.',
      'Maintained smooth cross-functional delivery between marketing, design, and engineering.'
    ],
    tools: ['WordPress', 'UTM Builder', 'Bitly', 'Jira', 'Google Analytics']
  },
  {
    id: 'crm-social-linkedin-ads',
    title: 'CRM Nurturing, Social Media Strategy & LinkedIn Advertising',
    brand: 'PatSeer & iLearnings · Digital Growth',
    category: 'CRM & Social',
    timeframe: 'Jun 2024 – Present',
    headlineResult: 'Salesforce Certified (SCA) · HubSpot · Social Engagement',
    summary:
      'Combined Salesforce administration, HubSpot CRM database workflows, Canva visual assets, and LinkedIn Advertising skills to drive audience engagement and lead nurturing.',
    challenge:
      'Digital campaigns required consistent brand-focused social storytelling paired with structured CRM databases to nurture incoming audience interactions.',
    execution: [
      'Created engaging social media posts and Canva visuals tailored to audience interaction and digital branding.',
      'Applied Salesforce.com administration and HubSpot CRM techniques to organize databases and nurture customer interactions.',
      'Supported LinkedIn Advertising and cross-channel social strategy aligned with campaign goals.'
    ],
    outcomes: [
      'Completed foundational and advanced training across analytics, SEO, CRM databases, and LinkedIn Advertising.',
      'Earned Salesforce Certified Administrator (SCA), HubSpot, SEMrush, Google, and Graphic Design Essentials credentials.',
      'Connected top-of-funnel social engagement cleanly with structured CRM lead nurturing.'
    ],
    tools: ['Salesforce (SCA)', 'HubSpot', 'LinkedIn Advertising', 'Canva']
  }
];

let activeCategory = 'All';
let pdfViewMode = 'sheet';

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initCaseStudies();
  initCaseStudyModal();
  initPdfViewerModal();
  initInquiryForm();
  initPrintButton();
});

function initMobileNav() {
  const toggleBtn = document.getElementById('menuToggleBtn');
  const mobileNav = document.getElementById('mobileNav');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');

  if (!toggleBtn || !mobileNav) return;

  const setOpen = (isOpen) => {
    mobileNav.classList.toggle('hidden', !isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (iconOpen) iconOpen.classList.toggle('hidden', isOpen);
    if (iconClose) iconClose.classList.toggle('hidden', !isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initPrintButton() {
  const printBtn = document.getElementById('heroPrintBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

function initCaseStudies() {
  const filterBtns = document.querySelectorAll('.filter-chip');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'All';
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      renderCaseStudies();
    });
  });

  renderCaseStudies();
}

function renderCaseStudies() {
  const grid = document.getElementById('caseStudiesGrid');
  if (!grid) return;

  const visible = activeCategory === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((item) => item.category === activeCategory);

  grid.innerHTML = '';

  visible.forEach((study) => {
    const article = document.createElement('article');
    article.className = 'dossier-card';

    const top = document.createElement('div');
    top.className = 'stack-sm';

    const title = document.createElement('h3');
    title.className = 'cs-title';
    title.textContent = study.title;

    const meta = document.createElement('div');
    meta.className = 'cs-meta';
    meta.innerHTML = `<span>${escapeHtml(study.brand)}</span><span aria-hidden="true">·</span><span>${escapeHtml(study.category)}</span><span aria-hidden="true">·</span><span class="cs-time">${escapeHtml(study.timeframe)}</span>`;

    const resultBox = document.createElement('div');
    resultBox.className = 'cs-result-box';
    resultBox.textContent = study.headlineResult;

    const summary = document.createElement('p');
    summary.className = 'card-desc';
    summary.textContent = study.summary;

    top.append(title, meta, resultBox, summary);

    const bottom = document.createElement('div');
    bottom.className = 'stack-sm';

    const toolsRow = document.createElement('div');
    toolsRow.className = 'tag-row';
    study.tools.forEach((tool) => {
      const chip = document.createElement('span');
      chip.className = 'tag-muted';
      chip.textContent = tool;
      toolsRow.appendChild(chip);
    });

    const readBtn = document.createElement('button');
    readBtn.type = 'button';
    readBtn.className = 'btn-case-study';
    readBtn.setAttribute('aria-label', `Read case study: ${study.title}`);
    readBtn.innerHTML = `<span>Read Case Study</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`;
    readBtn.addEventListener('click', () => openCaseStudyModal(study));

    bottom.append(toolsRow, readBtn);
    article.append(top, bottom);
    grid.appendChild(article);
  });
}

function initCaseStudyModal() {
  const modal = document.getElementById('caseStudyModal');
  const dialog = document.getElementById('caseStudyDialog');
  const closeBtn = document.getElementById('csModalCloseBtn');

  if (!modal) return;

  modal.addEventListener('click', closeCaseStudyModal);
  if (dialog) dialog.addEventListener('click', (e) => e.stopPropagation());
  if (closeBtn) closeBtn.addEventListener('click', closeCaseStudyModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseStudyModal();
    }
  });
}

function openCaseStudyModal(study) {
  const modal = document.getElementById('caseStudyModal');
  const meta = document.getElementById('csModalMeta');
  const title = document.getElementById('csModalTitle');
  const body = document.getElementById('csModalBody');

  if (!modal || !meta || !title || !body) return;

  meta.textContent = `${study.brand} · ${study.category} · ${study.timeframe}`;
  title.textContent = study.title;

  const execItems = study.execution.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const outcomeItems = study.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const toolChips = study.tools.map((tool) => `<span class="cert-chip">${escapeHtml(tool)}</span>`).join('');

  body.innerHTML = `
    <div class="modal-outcome-banner">KEY OUTCOME: ${escapeHtml(study.headlineResult)}</div>
    <div>
      <h4 class="strip-kicker text-cobalt">Challenge</h4>
      <p class="card-desc" style="margin-top:6px;">${escapeHtml(study.challenge)}</p>
    </div>
    <div>
      <h4 class="strip-kicker">Execution Strategy</h4>
      <ul class="dossier-list" style="margin-top:6px;">${execItems}</ul>
    </div>
    <div>
      <h4 class="strip-kicker text-emerald">Measurable Outcomes</h4>
      <ul class="dossier-list" style="margin-top:6px;">${outcomeItems}</ul>
    </div>
    <div style="border-top:1px solid rgba(12,12,12,0.2); padding-top:14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
      <div class="tag-row">${toolChips}</div>
      <button type="button" class="btn-case-study" id="csFooterCloseBtn">Close</button>
    </div>
  `;

  const footerClose = document.getElementById('csFooterCloseBtn');
  if (footerClose) footerClose.addEventListener('click', closeCaseStudyModal);

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCaseStudyModal() {
  const modal = document.getElementById('caseStudyModal');
  if (modal && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function initPdfViewerModal() {
  const modal = document.getElementById('pdfViewerModal');
  const dialog = document.getElementById('pdfViewerDialog');
  const closeBtn = document.getElementById('pdfModalCloseBtn');
  const modeSheetBtn = document.getElementById('modeSheetBtn');
  const modeEmbedBtn = document.getElementById('modeEmbedBtn');

  ['navPdfBtn', 'heroPdfBtn', 'docPreviewBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', openPdfViewerModal);
  });

  if (modal) modal.addEventListener('click', closePdfViewerModal);
  if (dialog) dialog.addEventListener('click', (e) => e.stopPropagation());
  if (closeBtn) closeBtn.addEventListener('click', closePdfViewerModal);

  if (modeSheetBtn) {
    modeSheetBtn.addEventListener('click', () => {
      pdfViewMode = 'sheet';
      renderPdfStage();
    });
  }
  if (modeEmbedBtn) {
    modeEmbedBtn.addEventListener('click', () => {
      pdfViewMode = 'embed';
      renderPdfStage();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePdfViewerModal();
    }
  });
}

function openPdfViewerModal() {
  const modal = document.getElementById('pdfViewerModal');
  if (!modal) return;
  renderPdfStage();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePdfViewerModal() {
  const modal = document.getElementById('pdfViewerModal');
  if (modal && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function renderPdfStage() {
  const stage = document.getElementById('pdfStage');
  const modeSheetBtn = document.getElementById('modeSheetBtn');
  const modeEmbedBtn = document.getElementById('modeEmbedBtn');
  if (!stage) return;

  if (modeSheetBtn) modeSheetBtn.classList.toggle('active', pdfViewMode === 'sheet');
  if (modeEmbedBtn) modeEmbedBtn.classList.toggle('active', pdfViewMode === 'embed');

  if (pdfViewMode === 'embed') {
    stage.innerHTML = `
      <object data="Ajay_Rokade_LinkedIn_Profile.pdf" type="application/pdf" aria-label="LinkedIn Profile PDF" class="pdf-object">
        <div class="dossier-card" style="text-align:center; align-items:center;">
          <p class="card-desc"><strong>Inline PDF plugin is unavailable in this browser view.</strong></p>
          <div class="doc-actions">
            <a href="Ajay_Rokade_LinkedIn_Profile.pdf" download="Ajay_Rokade_LinkedIn_Profile.pdf" class="btn-signal">Download Ajay_Rokade_LinkedIn_Profile.pdf</a>
            <button type="button" class="btn-case-study" id="switchToSheetBtn">View Document Sheet</button>
          </div>
        </div>
      </object>
    `;
    const switchBtn = document.getElementById('switchToSheetBtn');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        pdfViewMode = 'sheet';
        renderPdfStage();
      });
    }
    return;
  }

  stage.innerHTML = `
    <div class="cv-sheet">
      <aside class="cv-sidebar">
        <div>
          <div class="cv-sidebar-kicker">Contact</div>
          <div class="cv-sidebar-lines">
            <div>rokadeajay85@gmail.com</div>
            <div><a href="https://www.linkedin.com/in/ajay-rokade/" target="_blank" rel="noreferrer" style="text-decoration:underline;">linkedin.com/in/ajay-rokade</a></div>
            <div>patseer.com</div>
          </div>
        </div>
        <div>
          <div class="cv-sidebar-kicker">Top Skills</div>
          <ul>
            <li>LinkedIn Advertising</li>
            <li>CRM Databases</li>
            <li>Salesforce.com Administration</li>
            <li>Off-Page SEO &amp; Link Building</li>
            <li>WordPress &amp; UTM Attribution</li>
          </ul>
        </div>
        <div>
          <div class="cv-sidebar-kicker">Certifications</div>
          <ul>
            <li>Salesforce Certified Administrator (SCA)</li>
            <li>Introduction to SEO</li>
            <li>Graphic Design Essentials</li>
            <li>SEMrush Certified (SEO &amp; Link Building)</li>
            <li>HubSpot Marketing Certified</li>
            <li>Google Analytics &amp; SEO Certified</li>
          </ul>
        </div>
      </aside>
      <div class="cv-main">
        <div style="border-bottom:1px solid rgba(12,12,12,0.2); padding-bottom:10px;">
          <h4>AJAY ROKADE</h4>
          <p style="font-size:0.75rem; font-weight:600; color:#0052CC; margin-top:4px;">SEO Specialist · Off-Page SEO, Link Building, WordPress &amp; CRM</p>
          <p style="font-size:0.75rem; color:#52524E; margin-top:2px;">Pune District, Maharashtra, India</p>
        </div>
        <div>
          <h5 class="mono-section-label">Summary</h5>
          <p class="card-desc" style="font-size:0.78rem; margin-top:6px;">
            SEO Specialist &amp; Digital Marketing Associate at PatSeer specializing in Off-Page SEO, Link Building, and growing online authority. Progressed from probation to Digital Marketing Associate within three months, backed by SEMrush, HubSpot, Google, and Salesforce certifications.
          </p>
        </div>
        <div class="stack-sm">
          <h5 class="mono-section-label">Experience</h5>
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; font-size:0.78rem; font-weight:700;">
              <span>PatSeer — Digital Marketing Associate</span>
              <span style="font-family:var(--font-mono); color:#52524E;">Nov 2024 – Present</span>
            </div>
            <ul class="dossier-list" style="font-size:0.75rem; margin-top:4px;">
              <li>Executed Off-Page SEO strategies to build quality backlinks and grow domain authority.</li>
              <li>Tracked rankings and organic traffic in SEMrush &amp; Google Analytics.</li>
              <li>Built WordPress campaign landing pages, UTM parameters, Bitly URLs, and Jira sprint workflows.</li>
            </ul>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; font-size:0.78rem; font-weight:700;">
              <span>PatSeer — Digital Marketing (Probation)</span>
              <span style="font-family:var(--font-mono); color:#52524E;">Aug 2024 – Nov 2024</span>
            </div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; font-size:0.78rem; font-weight:700;">
              <span>iLearnings — Digital Marketing Intern</span>
              <span style="font-family:var(--font-mono); color:#52524E;">Jun 2024 – Jul 2024</span>
            </div>
          </div>
        </div>
        <div style="border-top:1px solid rgba(12,12,12,0.2); padding-top:10px;">
          <h5 class="mono-section-label">Education</h5>
          <div style="font-size:0.78rem; margin-top:4px;">
            <strong>Savitribai Phule Pune University</strong> — Bachelor of Engineering - BE, Civil Engineering (2013 – 2017)
          </div>
        </div>
      </div>
    </div>
  `;
}

function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  const statusBanner = document.getElementById('inquiryStatusBanner');
  if (!form || !statusBanner) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const topicSelect = document.getElementById('contact-topic');
    const messageInput = document.getElementById('contact-message');

    const name = (nameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
    const topic = (topicSelect?.value || '').trim();
    const message = (messageInput?.value || '').trim();

    const errors = {};
    if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid work or personal email address.';
    if (message.length < 10) errors.message = 'Please add a short note (at least 10 characters).';

    setFieldError('error-name', errors.name);
    setFieldError('error-email', errors.email);
    setFieldError('error-message', errors.message);

    if (Object.keys(errors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);

    form.classList.add('hidden');
    statusBanner.classList.remove('hidden');
    statusBanner.innerHTML = `
      <div>
        <div style="font-size:0.9rem; font-weight:700;">Inquiry Ready for ${escapeHtml(name)}</div>
        <p style="font-size:0.75rem; margin-top:2px;">Topic: ${escapeHtml(topic)} · Your message has been validated. Open your email client to send it to rokadeajay85@gmail.com.</p>
      </div>
      <div class="inquiry-status-actions">
        <a href="mailto:rokadeajay85@gmail.com?subject=${subject}&body=${body}" class="btn-case-study">Open Email Client</a>
        <button type="button" class="btn-outline-mono" id="resetInquiryBtn">Send Another</button>
      </div>
    `;

    const resetBtn = document.getElementById('resetInquiryBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        statusBanner.classList.add('hidden');
        form.classList.remove('hidden');
      });
    }
  });
}

function setFieldError(elId, msg) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (msg) {
    el.textContent = msg;
    el.classList.remove('hidden');
  } else {
    el.textContent = '';
    el.classList.add('hidden');
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
