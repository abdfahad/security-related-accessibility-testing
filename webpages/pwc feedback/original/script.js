'use strict';

// Northstar Workspace password-update demonstration.
// This is entirely client-side: passwords are never sent or stored.
// Any non-empty current password is accepted, intentionally.

const form = document.getElementById('password-change-form');
const currentPassword = document.getElementById('current-password');
const newPassword = document.getElementById('new-password');
const confirmPassword = document.getElementById('confirm-password');
const confirmationError = document.getElementById('confirmation-error');
const successDialog = document.getElementById('success-dialog');
const successDone = document.getElementById('success-done');

// Start with an empty current-password field. Some browsers restore a
// previously entered value when revisiting a page.
currentPassword.value = '';
window.addEventListener('pageshow', () => {
  currentPassword.value = '';
});

function validateConfirmation() {
  const mismatch = confirmPassword.value.length > 0 &&
    confirmPassword.value !== newPassword.value;

  confirmPassword.setCustomValidity(mismatch ? 'The passwords do not match.' : '');
  confirmPassword.setAttribute('aria-invalid', mismatch ? 'true' : 'false');
  confirmationError.hidden = !mismatch;
  return !mismatch;
}

newPassword.addEventListener('input', validateConfirmation);
confirmPassword.addEventListener('input', validateConfirmation);

// Show and hide buttons are keyboard operable and announce their state.
document.querySelectorAll('[data-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.toggle);
    const show = target.type === 'password';
    target.type = show ? 'text' : 'password';
    button.textContent = show ? 'Hide' : 'Show';
    button.setAttribute('aria-pressed', String(show));
    const fieldName = target.id === 'current-password'
      ? 'current password'
      : target.id === 'new-password' ? 'new password' : 'confirm new password';
    button.setAttribute('aria-label', `${show ? 'Hide' : 'Show'} ${fieldName}`);
    target.focus();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  validateConfirmation();
  if (!form.reportValidity()) return;

  // Simulated success. No authentication, storage, or network request occurs.
  form.reset();
  confirmationError.hidden = true;
  confirmPassword.setCustomValidity('');
  confirmPassword.setAttribute('aria-invalid', 'false');

  // Re-mask password inputs if the user made any of them visible.
  document.querySelectorAll('[data-toggle]').forEach((button) => {
    const target = document.getElementById(button.dataset.toggle);
    target.type = 'password';
    button.textContent = 'Show';
    button.setAttribute('aria-pressed', 'false');
    const fieldName = target.id === 'current-password'
      ? 'current password'
      : target.id === 'new-password' ? 'new password' : 'confirm new password';
    button.setAttribute('aria-label', `Show ${fieldName}`);
  });

  successDialog.showModal();
  successDone.focus();
});

successDone.addEventListener('click', () => successDialog.close());

// Informational footer/support dialogs use native dialog semantics.
document.querySelectorAll('[data-open-info]').forEach((button) => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.openInfo);
    if (dialog) dialog.showModal();
  });
});

document.querySelectorAll('[data-close-info]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
