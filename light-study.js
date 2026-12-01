const study = document.querySelector('.study-stage');
const slider = document.querySelector('#day-share');
const presets = [...document.querySelectorAll('[data-light-share]')];

function displayLight(value, animated = false) {
  study.classList.toggle('switching', animated);
  study.toggleAttribute('data-edge', value === 0 || value === 100);
  study.style.setProperty('--share', value + '%');
  slider.value = String(value);
  slider.setAttribute('aria-valuetext', 'Дневной свет занимает ' + value + ' процентов кадра');
  for (const button of presets) {
    const target = Number(button.dataset.lightShare);
    const current = target === 50 ? value > 0 && value < 100 : value === target;
    button.setAttribute('aria-pressed', String(current));
  }
}

slider.addEventListener('input', () => displayLight(slider.valueAsNumber));
for (const button of presets) {
  button.addEventListener('click', event => displayLight(Number(button.dataset.lightShare), event.detail > 0));
}
