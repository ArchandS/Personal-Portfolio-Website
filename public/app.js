/**
 * Archand S - Portfolio Client JavaScript
 * Connects Frontend UI to Express.js Backend & Database REST APIs
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  let allProjects = [];
  let currentCategory = 'All';

  // DOM Elements
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  const projectsGrid = document.getElementById('projectsGrid');
  const projectFilters = document.getElementById('projectFilters');
  const skillsGrid = document.getElementById('skillsGrid');
  const educationTimeline = document.getElementById('educationTimeline');
  const publicationCardsWrapper = document.getElementById('publicationCardsWrapper');
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const btnSubmitContact = document.getElementById('btnSubmitContact');
  const btnSubmitText = document.getElementById('btnSubmitText');
  const toastContainer = document.getElementById('toastContainer');

  // Modals
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalYear = document.getElementById('modalYear');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalSummary = document.getElementById('modalSummary');
  const modalBullets = document.getElementById('modalBullets');
  const modalTechStack = document.getElementById('modalTechStack');
  const modalGithubLink = document.getElementById('modalGithubLink');

  // Add Project Modal Elements
  const newProjectModal = document.getElementById('newProjectModal');
  const btnOpenNewProjectModal = document.getElementById('btnOpenNewProjectModal');
  const newProjectCloseBtn = document.getElementById('newProjectCloseBtn');
  const btnCancelNewProject = document.getElementById('btnCancelNewProject');
  const newProjectForm = document.getElementById('newProjectForm');

  // Mobile Menu Toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Toast Notification Helper
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <span>${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}</span>
        <span>${message}</span>
      </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // 1. Fetch Profile Data (About, Education, Skills)
  async function loadProfile() {
    try {
      const res = await fetch('/api/profile');
      const json = await res.json();
      if (!json.success) return;

      const profile = json.data;

      // Render Education
      if (educationTimeline && profile.education) {
        educationTimeline.innerHTML = profile.education.map(edu => `
          <div class="timeline-item">
            <span class="timeline-dot"></span>
            <h4 class="timeline-institution">${edu.institution}</h4>
            <div class="timeline-degree">${edu.degree}</div>
            <div class="timeline-meta">
              <span>${edu.status}</span>
              <span>${edu.period} • ${edu.location}</span>
            </div>
            ${edu.highlights ? `<p class="timeline-notes">${edu.highlights}</p>` : ''}
          </div>
        `).join('');
      }

      // Render Skills
      renderSkills(profile.skills, 'all');

      // Bind Skill Filter Buttons
      document.querySelectorAll('.skills-filter-tabs .filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.skills-filter-tabs .filter-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const category = btn.dataset.category;
          renderSkills(profile.skills, category);
        });
      });

    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  }

  function renderSkills(skillsData, category) {
    if (!skillsGrid || !skillsData) return;

    let items = [];

    if (category === 'all' || category === 'languages') {
      skillsData.languages.forEach(s => items.push({ ...s, group: 'Languages' }));
    }
    if (category === 'all' || category === 'frameworks') {
      skillsData.frameworks.forEach(s => items.push({ ...s, group: 'Frameworks' }));
    }
    if (category === 'all' || category === 'ai') {
      skillsData.aiMl.forEach(s => items.push({ ...s, level: 'Specialization', group: 'AI & Deep Learning' }));
    }
    if (category === 'all' || category === 'tools') {
      skillsData.tools.forEach(s => items.push({ ...s, level: 'Dev Tools', group: 'Developer Tools' }));
    }

    skillsGrid.innerHTML = items.map(skill => `
      <div class="skill-card">
        <div class="skill-icon-wrap">
          ${getSkillIcon(skill.name)}
        </div>
        <div>
          <div class="skill-name">${skill.name}</div>
          <div class="skill-category-pill">${skill.group} • ${skill.level || 'Core'}</div>
        </div>
      </div>
    `).join('');
  }

  function getSkillIcon(name) {
    const n = name.toLowerCase();
    if (n.includes('python')) return '🐍';
    if (n.includes('java')) return '☕';
    if (n.includes('javascript') || n.includes('js')) return '⚡';
    if (n.includes('html') || n.includes('css')) return '🌐';
    if (n.includes('pytorch')) return '🔥';
    if (n.includes('tensorflow')) return '🧠';
    if (n.includes('react')) return '⚛️';
    if (n.includes('node') || n.includes('fastapi')) return '🚀';
    if (n.includes('numpy') || n.includes('pandas') || n.includes('matplotlib')) return '📊';
    if (n.includes('docker')) return '🐳';
    if (n.includes('git')) return '🐙';
    if (n.includes('lstm') || n.includes('cnn') || n.includes('attention') || n.includes('resnet')) return '🤖';
    if (n.includes('neural ode')) return '∫dx';
    return '💻';
  }

  // 2. Fetch High-Level Stats
  async function loadStats() {
    try {
      const res = await fetch('/api/stats');
      const json = await res.json();
      if (json.success && json.data) {
        const statElem = document.getElementById('statProjects');
        if (statElem) statElem.textContent = `${json.data.projects}+`;
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }

  // 3. Fetch Database Projects
  async function loadProjects(category = 'All') {
    try {
      projectsGrid.innerHTML = `
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Loading projects from database...</p>
        </div>
      `;

      const url = category === 'All' ? '/api/projects' : `/api/projects?category=${encodeURIComponent(category)}`;
      const res = await fetch(url);
      const json = await res.json();

      if (!json.success || !json.data || json.data.length === 0) {
        projectsGrid.innerHTML = `
          <div class="loading-state">
            <p>No projects found in this category.</p>
          </div>
        `;
        return;
      }

      allProjects = json.data;
      renderProjects(allProjects);

    } catch (err) {
      console.error('Error fetching projects:', err);
      projectsGrid.innerHTML = `
        <div class="loading-state">
          <p style="color:#ef4444;">Failed to connect to database. Ensure server is running.</p>
        </div>
      `;
    }
  }

  function renderProjects(projects) {
    projectsGrid.innerHTML = projects.map(proj => {
      const techList = proj.tech_stack ? proj.tech_stack.split(',').map(t => t.trim()) : [];
      return `
        <article class="project-card" data-id="${proj.id}">
          <div class="project-top-meta">
            <span class="project-cat-badge">${proj.category}</span>
            <span class="project-year">${proj.year}</span>
          </div>
          
          <h3 class="project-title">${proj.title}</h3>
          
          <p class="project-summary">${proj.summary}</p>

          ${proj.metrics ? `
            <div class="project-metrics-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
              <span>${proj.metrics}</span>
            </div>
          ` : ''}

          <div class="project-tech-tags">
            ${techList.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
          </div>

          <div class="project-card-footer">
            <button class="view-details-btn" onclick="openProjectModal(${proj.id})">
              <span>View Case Study</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>

            <a href="${proj.github_url || 'https://github.com/ArchandS'}" target="_blank" rel="noopener" class="proj-icon-link" title="Source Code">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  // Project Category Filters
  if (projectFilters) {
    projectFilters.querySelectorAll('.proj-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        projectFilters.querySelectorAll('.proj-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.filter;
        loadProjects(currentCategory);
      });
    });
  }

  // Open Project Details Modal (Exposed globally for onclick)
  window.openProjectModal = function(id) {
    const proj = allProjects.find(p => p.id === id);
    if (!proj) return;

    modalCategory.textContent = proj.category;
    modalTitle.textContent = proj.title;
    modalYear.textContent = proj.year;
    modalMetrics.textContent = proj.metrics || 'High-Impact Research';
    modalSummary.textContent = proj.summary;

    // Details Bullets
    const details = Array.isArray(proj.details) ? proj.details : [proj.details];
    modalBullets.innerHTML = details.map(item => `<li>${item}</li>`).join('');

    // Tech Stack
    const tags = proj.tech_stack ? proj.tech_stack.split(',').map(t => t.trim()) : [];
    modalTechStack.innerHTML = tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');

    // Links
    modalGithubLink.href = proj.github_url || 'https://github.com/ArchandS';

    projectModal.classList.add('active');
  };

  // Close Modals
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => projectModal.classList.remove('active'));
  }
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('active');
  });

  // 4. Add Project Modal (CRUD Demonstration)
  if (btnOpenNewProjectModal) {
    btnOpenNewProjectModal.addEventListener('click', () => {
      newProjectModal.classList.add('active');
    });
  }
  if (newProjectCloseBtn) {
    newProjectCloseBtn.addEventListener('click', () => newProjectModal.classList.remove('active'));
  }
  if (btnCancelNewProject) {
    btnCancelNewProject.addEventListener('click', () => newProjectModal.classList.remove('active'));
  }
  newProjectModal.addEventListener('click', (e) => {
    if (e.target === newProjectModal) newProjectModal.classList.remove('active');
  });

  if (newProjectForm) {
    newProjectForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      const category = document.getElementById('newCategory').value;
      const year = document.getElementById('newYear').value.trim();
      const summary = document.getElementById('newSummary').value.trim();
      const detailsRaw = document.getElementById('newDetails').value.trim();
      const tech_stack = document.getElementById('newTech').value.trim();
      const metrics = document.getElementById('newMetrics').value.trim();
      const github_url = document.getElementById('newGithub').value.trim();

      const details = detailsRaw ? detailsRaw.split('\n').filter(Boolean) : [summary];

      try {
        const res = await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            category,
            year,
            summary,
            details,
            tech_stack,
            metrics,
            github_url,
            featured: 1
          })
        });

        const json = await res.json();
        if (json.success) {
          showToast(`Project "${title}" added to database!`, 'success');
          newProjectModal.classList.remove('active');
          newProjectForm.reset();
          loadProjects(currentCategory);
          loadStats();
        } else {
          showToast(`Error: ${json.error}`, 'error');
        }
      } catch (err) {
        showToast('Network error while saving project', 'error');
      }
    });
  }

  // 5. Fetch Research Publications
  async function loadPublications() {
    if (!publicationCardsWrapper) return;
    try {
      const res = await fetch('/api/publications');
      const json = await res.json();
      if (!json.success || !json.data || json.data.length === 0) return;

      publicationCardsWrapper.innerHTML = json.data.map(pub => `
        <article class="publication-card">
          <div class="pub-status-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>${pub.status}</span>
          </div>
          <h3 class="pub-title">“${pub.title}”</h3>
          <div class="pub-meta">
            <span><strong>Authors:</strong> ${pub.authors}</span>
            <span><strong>Venue:</strong> ${pub.venue}</span>
            <span><strong>Year:</strong> ${pub.year}</span>
          </div>
          <p class="pub-abstract">${pub.description}</p>
        </article>
      `).join('');
    } catch (err) {
      console.error('Error fetching publications:', err);
    }
  }

  // 6. Contact Form Submission (Saves to Database via POST /api/contact)
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      formAlert.className = 'form-alert';
      formAlert.style.display = 'none';

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      btnSubmitContact.disabled = true;
      btnSubmitText.textContent = 'Saving to Database...';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message })
        });

        const json = await res.json();

        if (json.success) {
          formAlert.className = 'form-alert success';
          formAlert.textContent = json.message;
          formAlert.style.display = 'block';
          contactForm.reset();
          showToast('Message stored in database successfully!', 'success');
        } else {
          formAlert.className = 'form-alert error';
          formAlert.textContent = json.error || 'Failed to submit form.';
          formAlert.style.display = 'block';
          showToast(json.error || 'Submission error', 'error');
        }
      } catch (err) {
        formAlert.className = 'form-alert error';
        formAlert.textContent = 'Could not connect to backend server. Please verify the server is running.';
        formAlert.style.display = 'block';
        showToast('Connection failed', 'error');
      } finally {
        btnSubmitContact.disabled = false;
        btnSubmitText.textContent = 'Send Message';
      }
    });
  }

  // Initialize
  loadProfile();
  loadStats();
  loadProjects('All');
  loadPublications();
});
