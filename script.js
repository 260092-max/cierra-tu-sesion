const checkboxes = document.querySelectorAll('.check-item input');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const progressPercent = document.getElementById('progressPercent');
const completionMessage = document.getElementById('completionMessage');
const toast = document.getElementById('toast');

function updateProgress() {
  const completed = [...checkboxes].filter(item => item.checked).length;
  const total = checkboxes.length;
  const percent = Math.round((completed / total) * 100);

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${completed} de ${total} completados`;
  progressPercent.textContent = `${percent}%`;

  if (completed === total) {
    completionMessage.textContent = '¡Excelente! Terminaste la revisión. Tus cuentas merecen estar protegidas.';
  } else {
    completionMessage.textContent = 'Marca cada punto cuando lo hayas comprobado.';
  }
}

checkboxes.forEach(item => item.addEventListener('change', updateProgress));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 3000);
}

document.getElementById('reminderButton').addEventListener('click', () => {
  const completed = [...checkboxes].filter(item => item.checked).length;
  if (completed === checkboxes.length) {
    showToast('¡Muy bien! Recuerda cerrar sesión antes de salir.');
  } else {
    showToast('Revisa la lista para no dejar ninguna cuenta abierta.');
    document.getElementById('checklist').scrollIntoView({ behavior: 'smooth' });
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
updateProgress();
