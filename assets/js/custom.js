/* Laboratory Work 11 - Custom JavaScript for Contact Form */

document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.php-email-form');
  if (!form) return;

  // Form fields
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

  // Validation state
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

  // Helper: show error message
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

  // Helper: show success state
  function showSuccess(input) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    let errorMsg = input.parentNode.querySelector('.invalid-feedback');
    if (errorMsg) {
      errorMsg.textContent = '';
    }
  }

  // Validation: name (letters only)
  function validateName(input) {
    const value = input.value.trim();
    if (!value) {
      showError(input, 'This field is required');
      return false;
    }
    if (!/^[A-Za-z\s]+$/.test(value)) {
      showError(input, 'Letters only');
      return false;
    }
    showSuccess(input);
    return true;
  }

  // Validation: email
  function validateEmail(input) {
    const value = input.value.trim();
    if (!value) {
      showError(input, 'This field is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showError(input, 'Invalid email format');
      return false;
    }
    showSuccess(input);
    return true;
  }

  // Validation: phone (Lithuanian format)
  function validatePhone(input) {
    const value = input.value.trim();
    if (!value) {
      showError(input, 'This field is required');
      return false;
    }
    const digits = value.replace(/\D/g, '');
    if (digits.length !== 11 || !digits.startsWith('3706')) {
      showError(input, 'Invalid Lithuanian phone number');
      return false;
    }
    showSuccess(input);
    return true;
  }

  // Validation: address
  function validateAddress(input) {
    const value = input.value.trim();
    if (!value) {
      showError(input, 'This field is required');
      return false;
    }
    showSuccess(input);
    return true;
  }

  // Validation: rating (1-10)
  function validateRating(input) {
    const value = parseInt(input.value);
    if (!value || value < 1 || value > 10) {
      showError(input, 'Value must be 1-10');
      return false;
    }
    showSuccess(input);
    return true;
  }

  // Phone formatting: +370 6xx xxxxx
  function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');

    if (value.startsWith('3706')) {
      // already has country code
    } else if (value.startsWith('6')) {
      value = '370' + value;
    } else if (value.startsWith('370')) {
      if (value.length > 3 && value[3] !== '6') {
        value = '3706' + value.slice(3);
      }
    } else if (value.length > 0) {
      value = '3706' + value;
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

  // Update submit button state
  function updateSubmitButton() {
    const allValid = Object.values(validationState).every(v => v === true);
    submitBtn.disabled = !allValid;
  }

  // Event listeners
  firstName.addEventListener('input', function() {
    validationState.firstName = validateName(this);
    updateSubmitButton();
  });

  lastName.addEventListener('input', function() {
    validationState.lastName = validateName(this);
    updateSubmitButton();
  });

  email.addEventListener('input', function() {
    validationState.email = validateEmail(this);
    updateSubmitButton();
  });

  phone.addEventListener('input', function() {
    formatPhone(this);
    validationState.phone = validatePhone(this);
    updateSubmitButton();
  });

  address.addEventListener('input', function() {
    validationState.address = validateAddress(this);
    updateSubmitButton();
  });

  rating1.addEventListener('input', function() {
    validationState.rating1 = validateRating(this);
    updateSubmitButton();
  });

  rating2.addEventListener('input', function() {
    validationState.rating2 = validateRating(this);
    updateSubmitButton();
  });

  rating3.addEventListener('input', function() {
    validationState.rating3 = validateRating(this);
    updateSubmitButton();
  });

  // Clear button
  clearBtn.addEventListener('click', function() {
    form.reset();
    [firstName, lastName, email, phone, address, rating1, rating2, rating3].forEach(function(input) {
      input.classList.remove('is-invalid', 'is-valid');
    });
    document.querySelectorAll('.invalid-feedback').forEach(function(el) {
      el.textContent = '';
    });
    resultsDiv.innerHTML = '';
    submitBtn.disabled = true;
    Object.keys(validationState).forEach(function(key) {
      validationState[key] = false;
    });
  });

  // Form submit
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
});
