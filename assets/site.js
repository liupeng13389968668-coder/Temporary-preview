document.querySelectorAll('form button').forEach((button) => {
  button.addEventListener('click', () => {
    button.textContent = 'Project Details Submitted';
    setTimeout(() => {
      button.textContent = 'Submit Project Details';
    }, 1800);
  });
});
