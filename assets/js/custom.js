/* ============================================================
   Laboratory Work 11 - Contact Form Validation
   Laboratory Work 12 - Dynamic Skill Progress Module
   ============================================================ */

/* ------------------------------------------------------------
   Lab 11: Contact Form Validation
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', function() {
  // ========== Lab 11: Contact Form ==========
  const form = document.querySelector('.php-email-form');
  if (form) {
    const firstName = form.querySelector('input[name="first_name"]');
    const lastName = form.querySelector('input[name="last_name"]');
    const email = form.querySelector('input[name="email"]');
    const phone = form.querySelector('input[name="phone"]');
    const address = form.querySelector('input[name="address"]');
    const rating1 = form.querySelector('input[name="rating1"]');
    const rating2 = form.querySelector('input[name="rating2"]');
    const rating3 = form.querySelector('input[name="rating3"]');

    const submitBtn = form.querySelector('button[type="submit"]');
    const clearBtn = form.querySelector('button[type="button"]');
    const resultsDiv = document.getElementById('form-results');

    const validationState = {
      firstName: false,
      lastName: false,
      email: false,
      phone: false,
      address: false,
      rating1: false,
      rating2: false,
      rating3: false
    };

    function showError(input, message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      let errorMsg = input.parentNode.querySelector('.invalid-feedback');
      if (!errorMsg) {
        errorMsg = document.createElement('div');
        errorMsg.className = 'invalid-feedback';
        errorMsg.style.color = '#dc3545';
        errorMsg.style.fontSize = '0.875rem';
        errorMsg.style.marginTop = '0.25rem';
        input.parentNode.appendChild(errorMsg);
      }
      errorMsg.textContent = message;
    }

    function showSuccess(input) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      let errorMsg = input.parentNode.querySelector('.invalid-feedback');
      if (errorMsg) errorMsg.textContent = '';
    }

    function validateName(input) {
      const value = input.value.trim();
      if (!value) { showError(input, 'This field is required'); return false; }
      if (!/^[A-Za-z\s]+$/.test(value)) { showError(input, 'Letters only'); return false; }
      showSuccess(input); return true;
    }

    function validateEmail(input) {
      const value = input.value.trim();
      if (!value) { showError(input, 'This field is required'); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { showError(input, 'Invalid email format'); return false; }
      showSuccess(input); return true;
    }

    function validatePhone(input) {
      const value = input.value.trim();
      if (!value) { showError(input, 'This field is required'); return false; }
      const digits = value.replace(/\D/g, '');
      if (digits.length !== 11 || !digits.startsWith('3706')) { showError(input, 'Invalid Lithuanian phone number'); return false; }
      showSuccess(input); return true;
    }

    function validateAddress(input) {
      const value = input.value.trim();
      if (!value) { showError(input, 'This field is required'); return false; }
      showSuccess(input); return true;
    }

    function validateRating(input) {
      const value = parseInt(input.value);
      if (!value || value < 1 || value > 10) { showError(input, 'Value must be 1-10'); return false; }
      showSuccess(input); return true;
    }

    function formatPhone(input) {
      let value = input.value.replace(/\D/g, '');
      if (!value.startsWith('3706')) {
        if (value.startsWith('6')) value = '370' + value;
        else if (value.startsWith('370')) {
          if (value.length > 3 && value[3] !== '6') value = '3706' + value.slice(3);
        } else if (value.length > 0) value = '3706' + value;
      }
      if (value.length > 11) value = value.slice(0, 11);
      let formatted = '';
      if (value.length > 0) formatted = '+';
      if (value.length >= 3) formatted += value.slice(0, 3) + ' ';
      if (value.length >= 6) formatted += value.slice(3, 6) + ' ';
      if (value.length > 6) formatted += value.slice(6);
      else if (value.length > 3) formatted += value.slice(3);
      input.value = formatted;
      return formatted;
    }

    function updateSubmitButton() {
      const allValid = Object.values(validationState).every(v => v === true);
      submitBtn.disabled = !allValid;
    }

    firstName.addEventListener('input', function() { validationState.firstName = validateName(this); updateSubmitButton(); });
    lastName.addEventListener('input', function() { validationState.lastName = validateName(this); updateSubmitButton(); });
    email.addEventListener('input', function() { validationState.email = validateEmail(this); updateSubmitButton(); });
    phone.addEventListener('input', function() { formatPhone(this); validationState.phone = validatePhone(this); updateSubmitButton(); });
    address.addEventListener('input', function() { validationState.address = validateAddress(this); updateSubmitButton(); });
    rating1.addEventListener('input', function() { validationState.rating1 = validateRating(this); updateSubmitButton(); });
    rating2.addEventListener('input', function() { validationState.rating2 = validateRating(this); updateSubmitButton(); });
    rating3.addEventListener('input', function() { validationState.rating3 = validateRating(this); updateSubmitButton(); });

    clearBtn.addEventListener('click', function() {
      form.reset();
      [firstName, lastName, email, phone, address, rating1, rating2, rating3].forEach(function(input) {
        input.classList.remove('is-invalid', 'is-valid');
      });
      document.querySelectorAll('.invalid-feedback').forEach(function(el) { el.textContent = ''; });
      resultsDiv.innerHTML = '';
      submitBtn.disabled = true;
      Object.keys(validationState).forEach(function(key) { validationState[key] = false; });
    });

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        address: address.value.trim(),
        rating1: parseInt(rating1.value),
        rating2: parseInt(rating2.value),
        rating3: parseInt(rating3.value)
      };
      console.log(formData);
      const average = ((formData.rating1 + formData.rating2 + formData.rating3) / 3).toFixed(2);
      resultsDiv.innerHTML = `
        <div class="form-results">
          <p>First name: ${formData.firstName}</p>
          <p>Last name: ${formData.lastName}</p>
          <p>Email: ${formData.email}</p>
          <p>Phone number: ${formData.phone}</p>
          <p>Address: ${formData.address}</p>
          <p>Rating 1: ${formData.rating1}</p>
          <p>Rating 2: ${formData.rating2}</p>
          <p>Rating 3: ${formData.rating3}</p>
          <hr>
          <p><strong>${formData.firstName} ${formData.lastName}: ${average}</strong></p>
        </div>
      `;
    });
  }

  /* ------------------------------------------------------------
     Lab 12: Dynamic Skill Progress Module
     ------------------------------------------------------------ */
  const SKILLS_STORAGE_KEY = 'skills_data_v1';

  const defaultSkills = [
    { name: 'Python', status: 'Planned', xp: 80 },
    { name: 'TensorFlow', status: 'Planned', xp: 50 },
    { name: 'SQL', status: 'Planned', xp: 40 },
    { name: 'Machine Learning', status: 'In Progress', xp: 70 },
    { name: 'Git & Version Control', status: 'In Progress', xp: 35 },
    { name: 'Data Analysis', status: 'Completed', xp: 60 },
    { name: 'Docker', status: 'Completed', xp: 30 }
  ];

  let skills = loadFromLocalStorage();

  /* ---- Function 1: loadFromLocalStorage ---- */
  function loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem(SKILLS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('localStorage read error:', e);
    }
    return defaultSkills.map(s => ({ ...s }));
  }

  /* ---- Function 2: saveToLocalStorage ---- */
  function saveToLocalStorage() {
    try {
      localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(skills));
    } catch (e) {
      console.warn('localStorage write error:', e);
    }
  }

  /* ---- Function 3: calculateProgress ---- */
  function calculateProgress() {
    const totalXp = skills.filter(s => s.status === 'Completed').reduce((sum, s) => sum + s.xp, 0);
    const completedCount = skills.filter(s => s.status === 'Completed').length;

    let level, rank, levelStart, levelEnd;

    if (totalXp >= 300) {
      level = 4; rank = 'Professional'; levelStart = 300; levelEnd = 300;
    } else if (totalXp >= 150) {
      level = 3; rank = 'Specialist'; levelStart = 150; levelEnd = 299;
    } else if (totalXp >= 50) {
      level = 2; rank = 'Trainee'; levelStart = 50; levelEnd = 149;
    } else {
      level = 1; rank = 'Beginner'; levelStart = 0; levelEnd = 49;
    }

    let progressPct;
    if (level === 4) {
      progressPct = 100;
    } else {
      const range = levelEnd - levelStart;
      // Guard against division by zero
      if (range <= 0) {
        progressPct = 0;
      } else {
        // Add +1 epsilon so entering a new level shows at least ~1% progress instead of 0%
        const rawPct = ((totalXp - levelStart + 1) / range) * 100;
        progressPct = Math.min(Math.max(Math.round(rawPct), 0), 100);
      }
    }

    const completionRate = skills.length > 0 ? Math.round((completedCount / skills.length) * 100) : 0;

    return { totalXp, level, rank, progressPct, completedCount, completionRate, levelStart, levelEnd };
  }

  /* ---- Function 4: renderBoard ---- */
  function renderBoard() {
    const columns = {
      'Planned': document.getElementById('planned-column'),
      'In Progress': document.getElementById('in-progress-column'),
      'Completed': document.getElementById('completed-column')
    };

    Object.values(columns).forEach(col => { if (col) col.innerHTML = ''; });

    skills.forEach((skill, index) => {
      const col = columns[skill.status];
      if (!col) return;

      const card = document.createElement('div');
      card.className = 'kanban-card mb-3';
      card.innerHTML = `
        <h6 class="mb-0 fw-bold">${skill.name}</h6>
        <span class="badge xp-badge bg-${skill.status === 'Completed' ? 'success' : skill.status === 'In Progress' ? 'warning' : 'primary'}">
          ${skill.xp} XP
        </span>
        <select class="form-select form-select-sm status-select mt-2" data-index="${index}">
          <option value="Planned" ${skill.status === 'Planned' ? 'selected' : ''}>Planned</option>
          <option value="In Progress" ${skill.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
          <option value="Completed" ${skill.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      `;
      col.appendChild(card);

      const select = card.querySelector('.status-select');
      select.addEventListener('change', function() {
        skills[index].status = this.value;
        saveToLocalStorage();
        init();
      });
    });
  }

  /* ---- Function 5: updateUI ---- */
  function updateUI() {
    const progress = calculateProgress();

    // XP / Level / Rank
    const totalXpEl = document.getElementById('total-xp');
    const levelEl = document.getElementById('level-value');
    const rankEl = document.getElementById('rank-value');
    if (totalXpEl) totalXpEl.textContent = `${progress.totalXp} XP`;
    if (levelEl) levelEl.textContent = `Level ${progress.level}`;
    if (rankEl) rankEl.textContent = progress.rank;

    // Progress Bar
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
      progressBar.style.width = `${progress.progressPct}%`;
      progressBar.setAttribute('aria-valuenow', progress.progressPct);
      if (progress.level === 4) {
        progressBar.textContent = '100% Max Rank Reached';
      } else {
        progressBar.textContent = `${progress.progressPct}%`;
      }
    }

    // Rank Message (dynamic based on level)
    const rankMessageEl = document.getElementById('rank-message');
    if (rankMessageEl) {
      if (progress.level === 4) {
        rankMessageEl.textContent = 'You have achieved Professional Rank!';
        rankMessageEl.className = 'text-success d-block';
      } else {
        const xpNeeded = (progress.levelEnd + 1) - progress.totalXp;
        rankMessageEl.textContent = `Current Rank: ${progress.rank} — ${xpNeeded} XP needed for next rank`;
        rankMessageEl.className = 'text-warning d-block';
      }
    }

    // Stats
    const totalSkillsEl = document.getElementById('total-skills');
    const completedSkillsEl = document.getElementById('completed-skills');
    const completionRateEl = document.getElementById('completion-rate');
    const inProgressEl = document.getElementById('in-progress-skills');

    if (totalSkillsEl) totalSkillsEl.textContent = skills.length;
    if (completedSkillsEl) completedSkillsEl.textContent = progress.completedCount;
    if (completionRateEl) completionRateEl.textContent = `${progress.completionRate}%`;
    if (inProgressEl) {
      const inProgressCount = skills.filter(s => s.status === 'In Progress').length;
      inProgressEl.textContent = inProgressCount;
    }
  }

  /* ---- Function 6: init ---- */
  function init() {
    renderBoard();
    updateUI();
  }

  // Initialize if skill progress elements exist on this page
  if (document.getElementById('skill-progress') || document.getElementById('planned-column')) {
    init();
  }
});
