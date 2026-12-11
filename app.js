// مخطّط المذاكرة — منطق التوزيع
function buildPlan(subjects, dailyHours, days) {
  if (!subjects.length || dailyHours <= 0 || days <= 0) return [];
  var totalWeight = subjects.reduce(function (s, x) { return s + x.hours * x.weight; }, 0);
  var budget = dailyHours * days;
  var sessions = [];
  subjects.forEach(function (s) {
    var target = totalWeight > 0 ? (s.hours * s.weight / totalWeight) * budget : 0;
    sessions.push({ name: s.name, left: Math.round(target * 2) / 2 });
  });
  var plan = [];
  for (var d = 0; d < days; d++) plan.push({ day: d + 1, items: [], used: 0 });
  // round robin: put the biggest remaining need into the emptiest day
  var guard = 0;
  while (guard++ < 500) {
    var open = sessions.filter(function (s) { return s.left > 0; });
    if (!open.length) break;
    open.sort(function (a, b) { return b.left - a.left; });
    plan.sort(function (a, b) { return a.used - b.used; });
    var day = plan[0];
    var s = open[0];
    var chunk = Math.min(1, s.left, Math.max(0.5, dailyHours - day.used));
    if (chunk <= 0) break;
    day.items.push({ name: s.name, hours: chunk });
    day.used = Math.round((day.used + chunk) * 10) / 10;
    s.left = Math.round((s.left - chunk) * 10) / 10;
    if (day.used >= dailyHours) day.used = dailyHours;
    if (plan.every(function (p) { return p.used >= dailyHours; })) break;
  }
  return plan.filter(function (p) { return p.items.length; });
}
if (typeof module !== 'undefined') module.exports = { buildPlan: buildPlan };
