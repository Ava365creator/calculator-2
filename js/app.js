// Basic safe-ish evaluator and UI wiring for calculator
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let expr = '';

function update() {
  display.value = expr || '0';
}

function safeEvaluate(s) {
  // allow digits, whitespace, operators, parentheses, and dot
  if (!/^[0-9+\-*/().\s]+$/.test(s)) throw new Error('Invalid characters');
  // simple evaluation using Function (safer than eval since it's expression-only)
  // still keep minimal risk by validation above
  // eslint-disable-next-line no-new-func
  return Function('"use strict"; return (' + s + ')')();
}

buttons.forEach(b => {
  b.addEventListener('click', () => {
    const v = b.dataset.value;
    if (v === 'C') { expr = ''; update(); return; }
    if (v === 'DEL') { expr = expr.slice(0, -1); update(); return; }
    if (v === '=') {
      try {
        const normalized = expr.replace(/×/g, '*').replace(/÷/g, '/');
        const result = safeEvaluate(normalized);
        expr = String(result);
        update();
      } catch (e) {
        display.value = 'Error';
        expr = '';
      }
      return;
    }

    expr += v;
    update();
  });
});

// keyboard support
window.addEventListener('keydown', (ev) => {
  const k = ev.key;
  if ((/^[0-9+\-*/().]$/).test(k)) { expr += k; update(); return; }
  if (k === 'Enter') { document.querySelector('[data-value="="]').click(); return; }
  if (k === 'Backspace') { expr = expr.slice(0, -1); update(); return; }
  if (k === 'Escape') { expr = ''; update(); return; }
});
