'use strict';
/* ===== Завдання 2: таблиця 6×6 ===== */
const VARIANT = 7;                    // варіант 117 → 117 mod 10 = 7 (список 1–10)
const SIZE = 6;
const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

/* заповнення числами 1…36 по рядках */
let n = 1;
for (let r = 0; r < SIZE; r++) {
  const tr = grid.insertRow();
  for (let c = 0; c < SIZE; c++) tr.insertCell().textContent = n++;
}

const randomColor = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
const cell = [...grid.querySelectorAll('td')].find(td => Number(td.textContent) === VARIANT);

/* наведення — випадковий колір */
cell.addEventListener('mouseover', () => { cell.style.backgroundColor = randomColor(); });
/* click — колір з палітри */
cell.addEventListener('click', () => { cell.style.backgroundColor = palette.value; });
/* dblclick (варіант 7) — рядки таблиці, починаючи з обраного, через один */
cell.addEventListener('dblclick', () => {
  const start = cell.parentElement.rowIndex;
  for (let r = start; r < grid.rows.length; r += 2) {
    [...grid.rows[r].cells].forEach(td => td.style.backgroundColor = palette.value);
  }
});
