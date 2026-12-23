import { formatRupees, summarise, validate, yearlyBreakdown } from './calc.js';

const form = document.querySelector('#calculator');
const result = document.querySelector('#result');
const breakdown = document.querySelector('#breakdown');
const fields = ['monthly', 'rate', 'years'];

const readNumber = (name) => {
  const text = form.elements[name].value.trim();
  return text === '' ? NaN : Number(text);
};

function showErrors(errors) {
  for (const name of fields) {
    document.querySelector(`#${name}-error`).textContent = errors[name] ?? '';
    form.elements[name].setAttribute('aria-invalid', String(name in errors));
  }
}

function breakdownRow({ year, deposited, growth, total }) {
  const row = document.createElement('tr');
  const header = document.createElement('th');
  header.scope = 'row';
  header.textContent = year;
  row.append(header);
  for (const amount of [deposited, growth, total]) {
    const cell = document.createElement('td');
    cell.textContent = formatRupees(amount);
    row.append(cell);
  }
  return row;
}

function update({ focusError = false } = {}) {
  const values = Object.fromEntries(fields.map((name) => [name, readNumber(name)]));
  const errors = validate(values);
  showErrors(errors);

  const firstError = fields.find((name) => name in errors);
  result.hidden = Boolean(firstError);
  breakdown.hidden = Boolean(firstError);
  if (firstError) {
    if (focusError) form.elements[firstError].focus();
    return;
  }

  const { deposited, growth, total } = summarise(values.monthly, values.rate, values.years);
  document.querySelector('#total').textContent = formatRupees(total);
  document.querySelector('#deposited').textContent = formatRupees(deposited);
  document.querySelector('#growth').textContent = formatRupees(growth);

  const rows = yearlyBreakdown(values.monthly, values.rate, values.years).map(breakdownRow);
  document.querySelector('#breakdown-rows').replaceChildren(...rows);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  update({ focusError: true });
});

update();
