'use strict';

// Northstar sign-up prototype: there is no server, account creation, or storage.
// The strength library is zxcvbn 4.4.2 (loaded separately in index.html).

const signupForm = document.getElementById('signup-form');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const confirmError = document.getElementById('confirm-error');
const strengthStatus = document.getElementById('strength-status');
const strengthAdvice = document.getElementById('strength-advice');
const strengthBars = Array.from(document.querySelectorAll('.strength-bar'));

const STRENGTH_LABELS = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

function resetStrength() {
  strengthStatus.textContent = 'Not evaluated';
  strengthAdvice.textContent = 'Start typing to check how difficult your password may be to guess.';
  strengthBars.forEach((bar) => {
    bar.className = 'strength-bar';
  });
}

function updateStrength() {
  const password = passwordInput.value;
  if (!password) {
    resetStrength();
    return;
  }

  // Do not silently substitute a different password-scoring algorithm.
  if (typeof window.zxcvbn !== 'function') {
    strengthStatus.textContent = 'Temporarily unavailable';
    strengthAdvice.textContent = 'The strength checker could not load. Please check your internet connection. You can still submit this demo form.';
    strengthBars.forEach((bar) => { bar.className = 'strength-bar'; });
    return;
  }

  const context = [
    document.getElementById('first-name').value,
    document.getElementById('last-name').value,
    document.getElementById('email').value,
    document.getElementById('organization').value
  ].filter(Boolean);

  const evaluation = window.zxcvbn(password, context);
  const score = Math.max(0, Math.min(4, Number(evaluation.score) || 0));
  strengthStatus.textContent = STRENGTH_LABELS[score];

  // Show one more segment as the estimated strength increases.
  const activeSegments = score + 1;
  strengthBars.forEach((bar, index) => {
    bar.className = 'strength-bar' + (index < activeSegments ? ' is-active strength-level-' + score : '');
  });

  const feedback = evaluation.feedback || {};
  const advice = [feedback.warning, ...(feedback.suggestions || [])]
    .map((item) => String(item || '').trim())
    .filter(Boolean);

  strengthAdvice.textContent = advice.length > 0
    ? advice.join(' ')
    : (score === 4
      ? 'Strong estimate. For best protection, use a unique password for every account.'
      : 'A longer, less predictable password can be harder to guess.');
}

function validatePasswordConfirmation() {
  const mismatch = confirmInput.value.length > 0 && confirmInput.value !== passwordInput.value;
  confirmInput.setCustomValidity(mismatch ? 'Passwords do not match.' : '');
  confirmInput.setAttribute('aria-invalid', String(mismatch));
  confirmError.hidden = !mismatch;
  return !mismatch;
}

passwordInput.addEventListener('input', () => {
  updateStrength();
  validatePasswordConfirmation();
});

confirmInput.addEventListener('input', validatePasswordConfirmation);

// The strength score can use these values as user-specific context without
// sending those values to any external service.
['first-name', 'last-name', 'email', 'organization'].forEach((id) => {
  document.getElementById(id).addEventListener('input', () => {
    if (passwordInput.value) updateStrength();
  });
});

// Toggle visibility with an actual button, accessible to pointer and keyboard users.
document.querySelectorAll('[data-toggle-password]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.togglePassword);
    const willShow = target.type === 'password';
    target.type = willShow ? 'text' : 'password';
    button.textContent = willShow ? 'Hide' : 'Show';
    button.setAttribute('aria-pressed', String(willShow));
    button.setAttribute('aria-label', `${willShow ? 'Hide' : 'Show'} ${target.id === 'password' ? 'password' : 'confirm password'}`);
    target.focus();
  });
});

// The terms and privacy controls are functional native modal dialogs.
document.querySelectorAll('[data-open-dialog]').forEach((button) => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
  });
});

document.querySelectorAll('[data-close-dialog]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

// Clicking the backdrop closes the dialog; clicks within its contents do not.
document.querySelectorAll('dialog.info-dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswordConfirmation();
  if (!signupForm.reportValidity()) return;

  // A simulated submission: no network request and no persistence.
  window.alert('Account created');

  signupForm.reset();
  confirmInput.setCustomValidity('');
  confirmInput.setAttribute('aria-invalid', 'false');
  confirmError.hidden = true;
  passwordInput.type = 'password';
  confirmInput.type = 'password';
  document.querySelectorAll('[data-toggle-password]').forEach((button) => {
    button.textContent = 'Show';
    button.setAttribute('aria-pressed', 'false');
    const target = button.dataset.togglePassword;
    button.setAttribute('aria-label', target === 'password' ? 'Show password' : 'Show confirm password');
  });
  resetStrength();
  document.getElementById('first-name').focus();
});

resetStrength();
