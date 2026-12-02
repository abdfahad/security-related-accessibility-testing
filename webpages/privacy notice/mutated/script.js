'use strict';

// Browser-only sample interaction: nothing is transmitted or saved.
const earlyAccessForm = document.getElementById('early-access-form');
const formStatus = document.getElementById('form-status');

if (earlyAccessForm && formStatus) {
  earlyAccessForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!earlyAccessForm.reportValidity()) return;

    earlyAccessForm.reset();
    formStatus.textContent = 'Thanks! This is a demonstration: no information was submitted or saved.';
    formStatus.hidden = false;
    formStatus.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  });

  earlyAccessForm.addEventListener('input', () => {
    formStatus.hidden = true;
    formStatus.textContent = '';
  });
}
