const form = document.querySelector('.subscribe-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = form.querySelector('input');
    if (emailInput && emailInput.value.trim()) {
      alert(`Thank you! ${emailInput.value.trim()} has been added to our list.`);
      emailInput.value = '';
    }
  });
}
