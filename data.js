'use strict';
/* ===== Завдання 1: перевірка форми регулярними виразами ===== */
const L = "A-Za-zА-Яа-яІіЇїЄєҐґ";   // літери (Т = текст)

const rules = {
  // ТТТТТТ Т.Т.  — прізвище (літери) + пробіл + ініціали "Т.Т."
  pib:    { re: new RegExp(`^[${L}'’-]{2,}\\s[${L}]\\.[${L}]\\.$`), msg: 'Формат: Прізвище І.П.' },
  // ТТ №ЧЧЧЧЧЧ  — 2 літери, пробіл, знак №, 6 цифр
  idcard: { re: new RegExp(`^[${L}]{2}\\s№\\d{6}$`),               msg: 'Формат: АВ №123456' },
  // ЧЧ.ЧЧ.ЧЧЧЧ  — формат + перевірка реальної дати нижче
  birth:  { re: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/, msg: 'Формат: ДД.ММ.РРРР (існуюча дата)' },
  // м. ЧЧЧЧЧЧ  — "м." + назва міста (див. примітку в ІНСТРУКЦІЯ.md)
  address:{ re: new RegExp(`^м\\.\\s[${L}'’-]+$`),                  msg: 'Формат: м. Київ' },
  // тттттт@ттттт.com
  email:  { re: new RegExp(`^[${L}]+@[${L}]+\\.com$`),             msg: 'Формат: текст@текст.com' }
};

/* чи існує така дата (наприклад, 31.02.2005 — ні) */
function realDate(s) {
  const [d, m, y] = s.split('.').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  const data = [];
  document.querySelectorAll('.row').forEach(row => {
    const key = row.dataset.field;
    const input = row.querySelector('input');
    const val = input.value.trim();
    let valid = rules[key].re.test(val);
    if (valid && key === 'birth') valid = realDate(val);
    row.classList.toggle('error', !valid);          // виділення рядка з помилкою
    row.querySelector('.msg')?.remove();
    if (!valid) {
      ok = false;
      row.insertAdjacentHTML('beforeend', `<div class="msg">${rules[key].msg}</div>`);
    }
    data.push([row.querySelector('label').textContent, val]);
  });
  if (ok) showInfo(data);
});

/* вивід введеної інформації в окремому вікні */
function showInfo(data) {
  const w = window.open('', 'info', 'width=420,height=360');
  if (!w) { alert('Дозвольте спливаючі вікна для цього сайту'); return; }
  const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  w.document.write('<title>Введені дані</title><body style="font-family:Arial"><h3>Введені дані</h3>' +
    data.map(([k, v]) => `<p><b>${esc(k)}</b><br>${esc(v)}</p>`).join('') + '</body>');
  w.document.close();
}
