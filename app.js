const frames = [...document.querySelectorAll('.frames button')];
const images = [...document.querySelectorAll('.hero-images img')];
const captions = ['Пространство', 'Ритм реек', 'Линии света'];
frames.forEach((frame, index) => frame.addEventListener('click', () => {
  frames.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  images.forEach((image, i) => image.classList.toggle('show', i === index));
  document.querySelector('.frame-caption').innerHTML = 'Галерея студии <b>/</b> ' + captions[index];
}));
const system = document.querySelector('#system');
const area = document.querySelector('#area');
const prices = { shadow: 3000, slats: 5200, light: 4600 };
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
function calculate() {
  const rate = prices[system.value];
  document.querySelector('#area-value').value = area.value + ' м²';
  document.querySelector('#price').value = money(Number(area.value) * rate);
  document.querySelector('#formula').textContent = area.value + ' м² × ' + money(rate) + '/м²';
}
area.addEventListener('input', calculate);
system.addEventListener('change', calculate);
document.querySelectorAll('[data-system]').forEach(link => link.addEventListener('click', () => {
  system.value = link.dataset.system;
  calculate();
}));
document.querySelector('#download').addEventListener('click', () => {
  const content = ['СВОД — эскизный расчёт', '', system.selectedOptions[0].textContent,
    document.querySelector('#formula').textContent, 'Итого: ' + document.querySelector('#price').value,
    '', 'Демонстрационные ставки. Точная смета зависит от замера, профиля и раскладки света.'].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', content], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'СВОД — расчёт.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
calculate();
