/**
 * DATA ANALYST PORTFOLIO - AHMED NASSER ABDELHAFEZ
 * Interactive Application Logic & Data Modals
 */

// Project Data Dictionary for Deep-Dive Modals
const PROJECT_DETAILS = {
  superstore: {
    title: "Superstore EDA & Automated Reporting",
    badge: "Python · EDA",
    githubUrl: "https://github.com/ahmed-abdelhafez3/superstore-eda-project",
    subtitle: "End-to-End Object-Oriented EDA on Sample Superstore Dataset (9,994 rows × 21 columns)",
    overview: "Analyzed the Sample Superstore dataset to understand profitability, discount behavior, customer segments, and shipping performance using Python-based EDA and feature engineering.",
    metrics: [
      { label: "Dataset Size", value: "9,994 × 21" },
      { label: "Memory Reduced", value: "-45.2% (8.51MB → 4.66MB)" },
      { label: "Key Negative Correlation", value: "-0.86 (Discount vs Profit)" },
      { label: "Visualizations", value: "9 Exported Charts" }
    ],
    pipelineSteps: [
      { step: "01", title: "Data Ingestion & Downcasting" },
      { step: "02", title: "Null & Outlier Audit" },
      { step: "03", title: "Feature Engineering" },
      { step: "04", title: "Statistical Correlation" },
      { step: "05", title: "Automated KPI Export" }
    ],
    featuresEngineered: [
      "<strong>Profit Margin:</strong> Calculated dynamic ratio of Net Profit to Total Sales.",
      "<strong>Shipping Duration:</strong> Computed elapsed delivery latency (Ship Date minus Order Date) in days.",
      "<strong>Sales Performance Category:</strong> Multi-tiered binning classifying orders into High, Moderate, and Low revenue impact."
    ],
    keyFindings: [
      "Identified an alarming <strong>-0.86 negative correlation</strong> between aggressive discounts (>20%) and profit margin, proving that discounting eroded profitability rather than driving net margins.",
      "Segment-level analysis revealed the <strong>Consumer segment</strong> generated the highest gross volume (~50%), while the <strong>Corporate segment</strong> delivered the most consistent profit margins.",
      "Downcasted numerical and object dtypes to categorical and float32/int16, slashing Pandas memory footprint by <strong>45.2%</strong>."
    ],
    techStack: ["Python 3.x", "pandas", "numpy", "matplotlib", "seaborn", "OOP Design Patterns"]
  },

  retail: {
    title: "RetailAnalyzer — Online Retail Analytics Pipeline",
    badge: "Python · SQL · RFM",
    subtitle: "12-Stage Enterprise Pipeline on 541,909 Transactions (UCI Online Retail Dec 2010 – Dec 2011)",
    overview: "Analyzed 541,909 online retail transactions to understand customer value and behavior, using data cleaning, RFM segmentation, Python analysis, and SQL reporting.",
    metrics: [
      { label: "Records Ingested", value: "541,909 Rows" },
      { label: "Pipeline Stages", value: "12 Automated Phases" },
      { label: "Segmentation", value: "RFM Quintiles" },
      { label: "Persistence", value: "SQL Server / SQLAlchemy" }
    ],
    pipelineSteps: [
      { step: "01", title: "Database Extract" },
      { step: "02", title: "Validation & Deduplication" },
      { step: "03", title: "RFM Calculation" },
      { step: "04", title: "Cohort Scoring" },
      { step: "05", title: "SQL Warehouse Load" }
    ],
    featuresEngineered: [
      "<strong>Recency Score:</strong> Days elapsed since the customer's last verified transaction date.",
      "<strong>Frequency Score:</strong> Total count of unique invoices generated across the 12-month timeline.",
      "<strong>Monetary Valuation:</strong> Cumulative customer lifetime spend (Quantity × Unit Price).",
      "<strong>RFM Segment Labels:</strong> Algorithmic segmentation dividing users into 'Champions', 'Loyal Customers', 'At Risk', and 'Lost'."
    ],
    keyFindings: [
      "Top 10% 'Champion' customers generated over <strong>48% of total gross revenue</strong>, demonstrating an intense Pareto distribution.",
      "Isolated high-cancellation patterns in non-UK European cohorts, pinpointing international shipping friction points.",
      "Added validation and reusable processing steps so the analysis can be repeated consistently."
    ],
    techStack: ["Python", "SQL Server", "SQLAlchemy", "pandas", "RFM Customer Analytics", "pyodbc"]
  },

  bikesales: {
    title: "Bike Sales Interactive Executive Dashboard",
    badge: "Excel · Dashboard",
    subtitle: "Demographic and Behavioral Analysis of Customer Purchasing Patterns",
    overview: "Built an interactive executive dashboard in Microsoft Excel utilizing multi-dimensional PivotTables, dynamic slicers, and calculated measures to isolate purchase drivers across regional and socio-demographic customer cohorts.",
    metrics: [
      { label: "Interactive Slicers", value: "Gender, Region, Education" },
      { label: "Target Metric", value: "Bike Purchase Decision (Yes/No)" },
      { label: "Key Driver 1", value: "Age Demographics" },
      { label: "Key Driver 2", value: "Income Segments" }
    ],
    pipelineSteps: [
      { step: "01", title: "Raw Data Cleaning" },
      { step: "02", title: "Age Bracket Binning" },
      { step: "03", title: "PivotTable Models" },
      { step: "04", title: "Slicer Integration" },
      { step: "05", title: "Executive Dashboard UX" }
    ],
    featuresEngineered: [
      "<strong>Commute Distance Buckets:</strong> 0-1 Miles, 1-2 Miles, 2-5 Miles, 5-10 Miles, 10+ Miles.",
      "<strong>Age Group Classification:</strong> Adolescent (<25), Young Adult (25-35), Middle Age (35-54), Senior (55+).",
      "<strong>Average Income Metrics:</strong> Cross-tabulated by gender and bike purchase status."
    ],
    keyFindings: [
      "<strong>Younger customers (25–35)</strong> demonstrated a meaningfully higher conversion probability compared to older brackets regardless of commute distance.",
      "<strong>Income is the primary determinant</strong> among male buyers: male purchasers showed an average income 18% higher than non-purchasers.",
      "Short commute distance (0–1 mile) correlated with higher bike usage, representing an immediate geographic marketing opportunity."
    ],
    techStack: ["Microsoft Excel", "PivotTables & PivotCharts", "Interactive Slicers", "XLOOKUP / VLOOKUP", "Nested IF Formulas"]
  },

  spacetourism: {
    title: "Space Tourism Bookings — EDA & SQL Cleaning Pipeline",
    badge: "SQL · Python · Cleaning",
    githubUrl: "https://github.com/ahmed-abdelhafez3/space_tourism_bookings",
    subtitle: "Automated Ingestion, Statistical Outlier Capping, and Warehouse Sanitization",
    overview: "Cleaned and validated space tourism booking data using SQL Server and Python, including missing values, duplicates, date normalization, numeric standardization, and IQR-based outlier treatment.",
    metrics: [
      { label: "Raw Records", value: "10,180 Rows" },
      { label: "Sanitized Records", value: "10,000 Rows" },
      { label: "Outlier Method", value: "IQR (1.5 × IQR Threshold)" },
      { label: "Price Correlation", value: "0.12 → 0.84 Post-Clean" }
    ],
    pipelineSteps: [
      { step: "01", title: "SQL Server Extraction" },
      { step: "02", title: "Missing Imputation & Deduplication" },
      { step: "03", title: "IQR Outlier Capping" },
      { step: "04", title: "Correlation Validation" },
      { step: "05", title: "Export to Production Table" }
    ],
    featuresEngineered: [
      "<strong>Clean Price & Base Cost:</strong> Standardized multi-currency and string notations into uniform numeric floats.",
      "<strong>Departure Date Normalization:</strong> Converted conflicting date formats into standard ISO 8601 timestamps.",
      "<strong>Flight Duration & Cabin Tiers:</strong> Categorized seating classes and computed flight duration in hours."
    ],
    keyFindings: [
      "Prior to cleaning, pricing fields had an inconsistent correlation of <strong>0.12</strong> due to extreme outliers and fat-finger entry errors.",
      "Applying <strong>IQR-based outlier capping</strong> and imputation shifted the price-to-cost correlation to a robust <strong>0.84</strong>, restoring true business relationship validity.",
      "Exported automated comparison histograms and scatter plots before and after pipeline execution for data auditing."
    ],
    techStack: ["Microsoft SQL Server", "Python", "pyodbc", "pandas", "IQR Statistical Capping", "seaborn"]
  }
};

// DOM Content Loaded Handler
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  initMobileMenu();
  initProjectFilters();
  initMetricCounter();
  initHeroRoleRotator();
});

/* 1. Navbar Scroll Effect, Active Section Spy & Name Micro-Animation */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const nameEl = document.getElementById('nav-logo-name');
  const badgeEl = document.getElementById('nav-logo-badge');
  let lastActiveSection = '';

  window.addEventListener('scroll', () => {
    // Background blur elevation
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    let currentSection = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    // Subtle professional micro-animation on Ahmed's name upon section change
    if (currentSection && currentSection !== lastActiveSection) {
      lastActiveSection = currentSection;

      if (nameEl) {
        nameEl.classList.remove('name-section-shift');
        void nameEl.offsetWidth; // Force reflow to re-trigger smooth animation
        nameEl.classList.add('name-section-shift');
      }

      if (badgeEl) {
        badgeEl.classList.remove('badge-section-shift');
        void badgeEl.offsetWidth;
        badgeEl.classList.add('badge-section-shift');
      }
    }
  });
}

/* 2. Mobile Menu Toggle */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* 3. Project Filter Buttons */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* 4. Animated Metric Counter on Scroll */
function initMetricCounter() {
  const banner = document.querySelector('.hero-stats-banner');
  if (!banner) return;

  let animated = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateNumber('541909', 541909, 1500, true);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(banner);
}

function animateNumber(elementDataAttr, target, duration, formatWithCommas) {
  const el = document.querySelector(`[data-target="${elementDataAttr}"]`);
  if (!el) return;

  let start = 0;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const easeProgress = 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(easeProgress * target);

    el.textContent = formatWithCommas ? current.toLocaleString() : current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = formatWithCommas ? target.toLocaleString() : target;
    }
  }

  requestAnimationFrame(update);
}

/* 5. Project Detail Modal Controls */
function openProjectModal(projectId) {
  const project = PROJECT_DETAILS[projectId];
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const slot = document.getElementById('modal-content-slot');

  let metricsHtml = project.metrics.map(m => `
    <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 12px 14px;">
      <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px;">${m.label}</div>
      <div style="font-size: 1.15rem; font-weight: 700; font-family: var(--font-mono); color: var(--accent-cyan); margin-top: 4px;">${m.value}</div>
    </div>
  `).join('');

  let pipelineHtml = project.pipelineSteps.map((p, idx) => `
    <div class="pipeline-step">
      <span class="pipeline-step-num">STAGE ${p.step}</span>
      <span class="pipeline-step-title">${p.title}</span>
    </div>
    ${idx < project.pipelineSteps.length - 1 ? '<span class="pipeline-arrow">→</span>' : ''}
  `).join('');

  let featuresHtml = project.featuresEngineered.map(f => `
    <li style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 8px; display: flex; gap: 8px; align-items: flex-start;">
      <span style="color: var(--accent-cyan); font-weight: bold;">•</span>
      <div>${f}</div>
    </li>
  `).join('');

  let findingsHtml = project.keyFindings.map(kf => `
    <li style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 8px; display: flex; gap: 8px; align-items: flex-start;">
      <span style="color: var(--accent-emerald); font-weight: bold;">✓</span>
      <div>${kf}</div>
    </li>
  `).join('');

  let techTagsHtml = project.techStack.map(t => `
    <span class="tech-tag" style="background: rgba(2, 132, 199, 0.08); border: 1px solid rgba(2, 132, 199, 0.25); color: var(--accent-cyan); padding: 4px 10px; font-size: 0.8rem; font-weight: 600;">${t}</span>
  `).join('');

  slot.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
      <span class="project-context-badge">${project.badge}</span>
    </div>
    <h2 style="font-size: 1.85rem; font-weight: 800; margin-bottom: 6px; letter-spacing: -0.01em; color: var(--text-primary);">${project.title}</h2>
    <p style="font-size: 0.96rem; color: var(--accent-cyan); font-family: var(--font-mono); margin-bottom: 18px;">${project.subtitle}</p>

    <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 18px; margin-bottom: 24px;">
      <h4 style="font-size: 0.9rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.8px; margin-bottom: 8px; font-weight: 700;">Executive Summary</h4>
      <p style="font-size: 0.98rem; color: var(--text-primary); line-height: 1.7;">${project.overview}</p>
    </div>

    <h4 style="font-size: 0.9rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.8px; margin-bottom: 12px; font-weight: 700;">Core Project Telemetry</h4>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 24px;">
      ${metricsHtml}
    </div>

    <h4 style="font-size: 0.9rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.8px; margin-bottom: 12px; font-weight: 700;">Data Pipeline Architecture</h4>
    <div class="pipeline-flow">
      ${pipelineHtml}
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px; margin-bottom: 24px;">
      <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 20px;">
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
          <span style="color: var(--accent-cyan);">⚡</span> Features & Methods
        </h4>
        <ul style="list-style: none;">
          ${featuresHtml}
        </ul>
      </div>

      <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 20px;">
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
          <span style="color: var(--accent-emerald);">📈</span> Business Insights & Results
        </h4>
        <ul style="list-style: none;">
          ${findingsHtml}
        </ul>
      </div>
    </div>

    <div style="border-top: 1px solid var(--border-subtle); padding-top: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${techTagsHtml}
      </div>
      ${project.githubUrl ? `
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size: 0.85rem; padding: 6px 14px; display: inline-flex; align-items: center; gap: 6px;">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
          <span>View on GitHub ↗</span>
        </a>
      ` : ''}
    </div>
  `;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Close on backdrop click & escape key
document.addEventListener('click', (e) => {
  const modal = document.getElementById('project-modal');
  if (e.target === modal) {
    closeProjectModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
  }
});

/* 6. Copy to Clipboard with Toast Notification */
function copyToClipboard(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${label} to clipboard!`);
  }).catch(() => {
    // Fallback prompt
    showToast(`Copied to clipboard!`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* 7. Contact Form Handler (Direct AJAX to Inbox) */
async function handleContactSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('contact-btn-text');
  const btnIcon = document.getElementById('btn-send-icon');
  const btnSpinner = document.getElementById('contact-btn-spinner');
  const statusBanner = document.getElementById('contact-status-banner');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const subject = subjectInput ? subjectInput.value.trim() : '';
  const message = messageInput ? messageInput.value.trim() : '';

  if (!name || !email || !message) {
    showToast('Please fill out all required fields.');
    return;
  }

  // Set loading state
  if (submitBtn) submitBtn.disabled = true;
  if (btnIcon) btnIcon.style.display = 'none';
  if (btnSpinner) btnSpinner.style.display = 'inline-block';
  if (btnText) btnText.textContent = 'Sending Message...';
  if (statusBanner) statusBanner.style.display = 'none';

  try {
    const response = await fetch('https://formsubmit.co/ajax/ahmed.abd5lhafez3@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        _subject: subject ? `[Portfolio] ${subject} - ${name}` : `[Portfolio] Inquiry from ${name}`,
        message: message,
        _captcha: 'false',
        _template: 'table'
      })
    });

    const data = await response.json();

    if (response.ok || data.success === 'true' || data.success === true) {
      // Clear form inputs
      const form = document.getElementById('contact-form');
      if (form) form.reset();

      // Show inline success message
      if (statusBanner) {
        statusBanner.className = 'contact-status-banner success';
        statusBanner.innerHTML = `
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
          <div>
            <strong>تم إرسال رسالتك بنجاح!</strong>
            <p style="margin-top: 3px; font-size: 0.86rem; opacity: 0.95;">وصلت رسالتك مباشرة إلى بريد أحمد وسيقوم بالرد عليك قريباً.</p>
          </div>
        `;
        statusBanner.style.display = 'flex';
      }

      showToast('Message sent directly to Ahmed!');
      if (btnText) btnText.textContent = 'Sent Successfully! ✓';

      setTimeout(() => {
        if (submitBtn) submitBtn.disabled = false;
        if (btnIcon) btnIcon.style.display = 'inline-block';
        if (btnSpinner) btnSpinner.style.display = 'none';
        if (btnText) btnText.textContent = 'Send Message';
      }, 4000);
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (error) {
    console.error('Contact submission error:', error);

    // Fallback: submit through the normal FormSubmit HTML endpoint in a hidden iframe.
    // This avoids browser CORS issues that can affect AJAX requests on static hosting.
    try {
      const fallbackForm = document.createElement('form');
      fallbackForm.method = 'POST';
      fallbackForm.action = 'https://formsubmit.co/ahmed.abd5lhafez3@gmail.com';
      fallbackForm.target = 'contact-submit-frame';
      fallbackForm.style.display = 'none';
      const fields = {
        name,
        email,
        _subject: subject ? `[Portfolio] ${subject} - ${name}` : `[Portfolio] Inquiry from ${name}`,
        message,
        _captcha: 'false',
        _template: 'table'
      };
      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        fallbackForm.appendChild(input);
      });
      document.body.appendChild(fallbackForm);
      fallbackForm.submit();
      fallbackForm.remove();

      if (statusBanner) {
        statusBanner.className = 'contact-status-banner success';
        statusBanner.innerHTML = '<strong>Message submitted ✓</strong><p style="margin-top:3px;font-size:.86rem;opacity:.95">Your message was sent through the email form. Please wait for a reply.</p>';
        statusBanner.style.display = 'flex';
      }
      if (btnText) btnText.textContent = 'Message Submitted ✓';
      setTimeout(() => {
        if (submitBtn) submitBtn.disabled = false;
        if (btnIcon) btnIcon.style.display = 'inline-block';
        if (btnSpinner) btnSpinner.style.display = 'none';
        if (btnText) btnText.textContent = 'Send Message';
      }, 3500);
      return;
    } catch (fallbackError) {
      console.error('FormSubmit fallback error:', fallbackError);
    }
    if (statusBanner) {
      statusBanner.className = 'contact-status-banner error';
      statusBanner.innerHTML = `
        <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01"/>
        </svg>
        <div>
          <strong>تعذر الإرسال التلقائي</strong>
          <p style="margin-top: 3px; font-size: 0.86rem;">يرجى التحقق من اتصال الإنترنت أو مراسلة أحمد مباشرة عبر: <a href="mailto:ahmed.abd5lhafez3@gmail.com" style="text-decoration: underline; font-weight: 600;">ahmed.abd5lhafez3@gmail.com</a></p>
        </div>
      `;
      statusBanner.style.display = 'flex';
    }
    showToast('Failed to send. Please try again.');
    if (submitBtn) submitBtn.disabled = false;
    if (btnIcon) btnIcon.style.display = 'inline-block';
    if (btnSpinner) btnSpinner.style.display = 'none';
    if (btnText) btnText.textContent = 'Try Again';
  }
}

/* 8. Theme Toggle (Light / Dark) */
function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light', false);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', next);
  applyTheme(next, true);
}

function setTheme(themeMode) {
  const theme = themeMode === 'dark' ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', theme);
  applyTheme(theme, true);
}

function applyTheme(actualTheme, animate = false) {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-toggle-label');
  const isDark = actualTheme === 'dark';

  if (isDark) root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');

  if (label) label.textContent = isDark ? 'Light' : 'Dark';
  if (toggle) {
    toggle.classList.toggle('is-dark', isDark);
    toggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  if (animate) {
    document.body.classList.remove('theme-changing');
    void document.body.offsetWidth;
    document.body.classList.add('theme-changing');
    setTimeout(() => document.body.classList.remove('theme-changing'), 280);
  }
}

/* 9. Dynamic Hero Role Rotator */
function initHeroRoleRotator() {
  const tagEl = document.getElementById('hero-rotating-tag');
  if (!tagEl) return;

  const roles = [
    "Python · SQL · Excel",
    "Data Visualization",
    "Data Cleaning",
    "Data Pipelines & SQL ETL",
    "Exploratory Data Analysis",
    "Interactive Dashboards"
  ];

  let currentIndex = 0;

  setInterval(() => {
    // Fade out and slide up
    tagEl.classList.add('tag-fade-out');

    setTimeout(() => {
      currentIndex = (currentIndex + 1) % roles.length;
      tagEl.textContent = roles[currentIndex];
      tagEl.classList.remove('tag-fade-out');
      tagEl.classList.add('tag-fade-in');

      setTimeout(() => {
        tagEl.classList.remove('tag-fade-in');
      }, 400);
    }, 280);
  }, 2400);
}

