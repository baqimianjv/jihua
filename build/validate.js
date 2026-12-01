const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync(process.argv[2], 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const D = sandbox.window.PLAN_DATA;

let errors = [];

if (D.weeks.length !== 26) errors.push(`weeks=${D.weeks.length}, expected 26`);

const ids = new Set();
let totalDays = 0;
const weekdayLabels = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

D.weeks.forEach((w, wi) => {
  if (ids.has(w.id)) errors.push(`duplicate week ${w.id}`);
  ids.add(w.id);
  let spanSum = 0;
  const start = parse(w.start);
  const end = parse(w.end);
  if (fmt(end) !== w.end) errors.push(`${w.id} bad end date`);
  const expectedEnd = new Date(start.getTime() + 6 * 86400000);
  if (fmt(expectedEnd) !== w.end) errors.push(`${w.id} range ${w.start}..${w.end} is not 7 days`);
  if (wi > 0) {
    const prevEnd = parse(D.weeks[wi - 1].end);
    const expectedStart = new Date(prevEnd.getTime() + 86400000);
    if (fmt(expectedStart) !== w.start) errors.push(`${w.id} start ${w.start} does not follow ${D.weeks[wi - 1].id}`);
  }
  let cursor = start;
  w.days.forEach((d, di) => {
    const span = d.span || 1;
    spanSum += span;
    if (d.d !== fmt(cursor)) errors.push(`${w.id} day ${di} date ${d.d} expected ${fmt(cursor)}`);
    if (d.lend) {
      const lend = parse(d.lend);
      const expectedSpan = Math.round((lend - parse(d.d)) / 86400000) + 1;
      if (span !== expectedSpan) errors.push(`${w.id} day ${di} span ${span} != ${expectedSpan}`);
      if (fmt(lend) !== d.lend) errors.push(`${w.id} day ${di} bad lend`);
      cursor = new Date(lend.getTime() + 86400000);
    } else {
      if (span !== 1) errors.push(`${w.id} day ${di} span ${span} without lend`);
      cursor = new Date(cursor.getTime() + 86400000);
    }
    if (!d.label) errors.push(`${w.id} day ${di} missing label`);
    if (!d.out) errors.push(`${w.id} day ${di} missing out`);
    const dayDate = parse(d.d);
    if (d.d < w.start || d.d > w.end) errors.push(`${w.id} day ${di} outside week`);
    if (!d.lend && weekdayLabels[dayDate.getDay()] !== d.label.slice(0, 2)) {
      errors.push(`${w.id} day ${di} label ${d.label} but weekday is ${weekdayLabels[dayDate.getDay()]}`);
    }
  });
  if (spanSum !== 7) errors.push(`${w.id} spans ${spanSum}, expected 7`);
  totalDays += spanSum;
});

D.stages.forEach((s) => {
  s.weeks.forEach((id) => { if (!ids.has(id)) errors.push(`stage ${s.id} references unknown ${id}`); });
});
const covered = new Set(D.stages.flatMap((s) => s.weeks));
D.weeks.forEach((w) => { if (!covered.has(w.id)) errors.push(`${w.id} not in any stage`); });

if (totalDays !== 182) errors.push(`total days=${totalDays}, expected 182`);
if (D.milestones.length !== 7) errors.push(`milestones=${D.milestones.length}, expected 7`);

const today = '2026-11-30';
const focusWeek = D.weeks.find((w) => today >= w.start && today <= w.end);
console.log('weeks:', D.weeks.length, '| total days:', totalDays, '| items:', D.weeks.reduce((n, w) => n + w.days.length, 0));
console.log('today week:', focusWeek ? focusWeek.id + ' ' + focusWeek.title : 'none');
if (focusWeek) {
  const day = focusWeek.days.find((d) => today >= d.d && today <= (d.lend || d.d));
  console.log('today day:', day ? day.label + ' | ' + day.learn + ' | ' + day.out : 'none');
}
if (errors.length) {
  console.log('\nERRORS (' + errors.length + '):');
  errors.forEach((e) => console.log(' -', e));
  process.exit(1);
} else {
  console.log('OK: data structure is consistent.');
}
