
const legacySections = {
  '#projects':'projects.html', '#systems':'systems.html', '#approach':'process.html',
  '#estimate':'estimate.html', '#comparison':'systems.html#comparison'
};
function resolveLegacyLink() {
  const target = legacySections[location.hash];
  if (document.body.dataset.page === 'index' && target) location.replace(target);
}
resolveLegacyLink();
window.addEventListener('hashchange',resolveLegacyLink);
const menu = document.querySelector('.mobile-menu');
document.addEventListener('click',event => {
  if (menu.open && !menu.contains(event.target)) menu.open=false;
});
menu.addEventListener('keydown',event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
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
const lineLength = document.querySelector('#line-length');
const money = value => value.toLocaleString('ru-RU') + ' ₽';
const measure = value => value.toLocaleString('ru-RU');
const systems = {
  shadow: {material:1950, install:1050, name:'Теневая система'},
  slats: {material:3600, install:1600, name:'Реечная система'},
  light: {material:2900, install:1700, name:'Световая система'}
};
const lightKitRate = 1600;
const lightInstallRate = 800;
const projects = {
  slats: {
    image:'hero', aspect:1672/941, title:'Лесной павильон', alt:'Гостиная с дубовыми рейками и верхним светом',
    brief:'В павильоне с окнами в пол рейки идут через всю гостиную. Дневной свет сверху подчёркивает глубину дерева.',
    nodes:[
      {x:45,y:18,title:'Ритм дубовых реек', description:'Вдоль потолка чередуются дерево и узкие тёмные промежутки. Направление реек связывает гостиную с видом на лес.'},
      {x:77,y:28,title:'Проём верхнего света', description:'Ряды реек обрываются по контуру светового проёма. На замере его границы привязывают к шагу реек.'}
    ]
  },
  shadow: {
    image:'shadow', aspect:4/3, title:'Светлая комната', alt:'Матовый потолок с теневым примыканием к светлым стенам',
    brief:'В светлой комнате границу потолка очерчивает тонкая тень. Углы остаются чёткими даже при мягком дневном свете.',
    nodes:[
      {x:38,y:68,title:'Угловое примыкание',description:'Теневые швы двух стен сходятся в углу. Ровная ширина зазора сохраняет непрерывный контур комнаты.'},
      {x:73,y:57,title:'Контур вдоль окна',description:'Тёмная линия проходит над окном. Она отделяет матовую плоскость потолка от освещённой стены.'}
    ]
  },
  light: {
    image:'light', aspect:4/3, title:'Камерная галерея', alt:'Три встроенные световые линии над тёмной галереей',
    brief:'В узкой галерее свет задаёт направление движения. Три параллельные линии ведут взгляд к дальней стене.',
    nodes:[
      {x:54,y:30,title:'Свет заподлицо',description:'Рассеиватель образует узкую светящуюся полосу в плоскости потолка. В смете комплект линии и его монтаж считаются за погонный метр.'},
      {x:74,y:70,title:'Окончание линии',description:'Линия останавливается перед дальней стеной. Раскладка определяет длину каждого отрезка и общую длину света для расчёта.'}
    ]
  }
};
let activeProject = 'slats';
function selectNode(index) {
  const project = projects[activeProject];
  const node = project.nodes[index];
  const imageHeight = 1000 / project.aspect;
  const width = 340;
  const height = 152;
  const x = Math.max(0, Math.min(1000-width, node.x*10-width/2));
  const y = Math.max(0, Math.min(imageHeight-height, node.y/100*imageHeight-height/2));
  const zoom = document.querySelector('#node-preview svg');
  zoom.setAttribute('viewBox',[x,y,width,height].join(' '));
  const image = zoom.querySelector('image');
  image.setAttribute('height',String(imageHeight));
  image.setAttribute('href','assets/' + project.image + '.webp');
  document.querySelector('#node-type').textContent = systems[activeProject].name;
  document.querySelector('#node-title').textContent = node.title;
  document.querySelector('#node-description').textContent = node.description;
  document.querySelector('#node-drawing').href = 'assets/' + activeProject + '-detail.svg';
  document.querySelectorAll('.pin').forEach((pin,i) => pin.setAttribute('aria-pressed',String(i === index)));
}
function showProject(key) {
  activeProject = key;
  const project = projects[key];
  const scene = document.querySelector('#scene-image');
  scene.src = 'assets/' + project.image + '.webp';
  scene.alt = project.alt;
  scene.style.aspectRatio = project.aspect;
  document.querySelector('#project-brief').textContent = project.brief;
  const pins = document.querySelector('#pins');
  pins.replaceChildren(...project.nodes.map((node,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pin';
    button.textContent = '+';
    button.style.left = node.x + '%';
    button.style.top = node.y + '%';
    button.setAttribute('aria-label',node.title);
    button.setAttribute('aria-controls','node-title node-description');
    button.addEventListener('click',() => selectNode(i));
    return button;
  }));
  selectNode(0);
}
function estimate() {
  const spec = systems[system.value];
  const square = Number(area.value);
  const length = Number(lineLength.value);
  return [
    {label:'Материалы потолка',quantity:square,unit:'м²',rate:spec.material},
    {label:'Монтаж потолка',quantity:square,unit:'м²',rate:spec.install},
    {label:'Комплект световой линии',quantity:length,unit:'м',rate:lightKitRate},
    {label:'Монтаж световой линии',quantity:length,unit:'м',rate:lightInstallRate}
  ];
}
function calculate() {
  const rows = estimate();
  document.querySelector('#area-value').value = area.value + ' м²';
  document.querySelector('#line-value').value = measure(Number(lineLength.value)) + ' м';
  document.querySelector('#price').value = money(rows.reduce((sum,row) => sum+row.quantity*row.rate,0));
  const list = document.querySelector('#estimate-lines');
  list.replaceChildren(...rows.map(row => {
    const item = document.createElement('div');
    const label = document.createElement('dt');
    label.textContent = row.label;
    const formula = document.createElement('small');
    formula.textContent = measure(row.quantity) + ' ' + row.unit + ' × ' + money(row.rate);
    label.append(formula);
    const cost = document.createElement('dd');
    cost.textContent = money(row.quantity*row.rate);
    item.append(label,cost);
    return item;
  }));
}
function selectSystem(key) {
  system.value = key;
  if (key === 'light' && Number(lineLength.value) === 0) lineLength.value = 6;
  lineLength.min = key === 'light' ? '0.5' : '0';
  document.querySelector('#line-min').textContent = measure(Number(lineLength.min)) + ' м';
  calculate();
}
document.querySelectorAll('#base-rates td').forEach((cell,i) => {
  const spec = Object.values(systems)[i];
  cell.textContent = money(spec.material+spec.install);
});

const explorer = document.querySelector('[data-interior]');
if (explorer) showProject(explorer.dataset.interior);
if (system) {
  const chosen = new URLSearchParams(location.search);
  const requested = chosen.get('system');
  if (chosen.has('area')) area.value = chosen.get('area');
  if (chosen.has('light')) lineLength.value = chosen.get('light');
  selectSystem(Object.hasOwn(systems,requested) ? requested : 'shadow');
  area.addEventListener('input',calculate);
  lineLength.addEventListener('input',calculate);
  system.addEventListener('change',() => selectSystem(system.value));
  document.querySelector('#download').addEventListener('click', () => {
    const rows = estimate().map(row => row.label + ' — ' + measure(row.quantity) + ' ' + row.unit + ' × ' + money(row.rate) + ' = ' + money(row.quantity*row.rate));
    const content = ['СВОД — эскизный расчёт', systems[system.value].name, '', ...rows, '',
      'Итого: ' + document.querySelector('#price').value,
      'Демонстрационные ставки. Точная смета зависит от замера, профиля и раскладки света.'].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', content], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'СВОД — расчёт.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
