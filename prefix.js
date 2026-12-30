const slider = document.querySelector('#prefix');
const grid = document.querySelector('#grid');
const requestIds = ['A', 'B', 'C'];
const length = Number(slider.max);
const cells = requestIds.map(id => {
  const row = document.createElement('div');
  row.className = 'line';
  row.textContent = id;
  grid.append(row);
  return Array.from({length}, () => row.appendChild(document.createElement('i')));
});

function refresh() {
  const prefix = Number(slider.value);
  const total = length * cells.length;
  const hits = prefix * (cells.length - 1);
  cells.forEach((row, r) => row.forEach((cell, i) => {
    cell.classList.toggle('hit', r > 0 && i < prefix);
  }));
  document.querySelector('#size').textContent = prefix + ' tokens';
  document.querySelector('#sample').textContent = '需计算 ' + (total - hits) + ' / ' + total + ' 个 Token';
  document.querySelector('#saving').textContent = '节省 ' + Number((100 * hits / total).toFixed(1)) + '%';
}
slider.addEventListener('input', refresh);
refresh();
