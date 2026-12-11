(function () {
  var KEY = 'vz_study_planner_v1';
  var state = { subjects: [], daily: 4, days: 5 };
  try { var raw = localStorage.getItem(KEY); if (raw) state = JSON.parse(raw); } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function renderList() {
    var tb = $('list'); tb.innerHTML = '';
    state.subjects.forEach(function (s, i) {
      var tr = document.createElement('tr');
      var w = s.weight === 2 ? 'امتحان قريب' : (s.weight === 1.5 ? 'مهم' : 'عادي');
      tr.innerHTML = '<td></td><td>' + s.hours + '</td><td>' + w + '</td><td><button class="ghost" data-i="' + i + '">حذف</button></td>';
      tr.children[0].textContent = s.name;
      tr.querySelector('button').onclick = function () { state.subjects.splice(i, 1); save(); renderList(); };
      tb.appendChild(tr);
    });
    $('hint').textContent = state.subjects.length ? '' : 'لسه مفيش مواد. ضيف مادة الأول.';
  }
  function renderPlan() {
    var plan = buildPlan(state.subjects, state.daily, state.days);
    var box = $('plan'); box.innerHTML = '';
    if (!plan.length) return;
    plan.forEach(function (d) {
      var merged = {};
      d.items.forEach(function (it) { merged[it.name] = (merged[it.name] || 0) + it.hours; });
      var div = document.createElement('div'); div.className = 'plan-day';
      var h = document.createElement('h3'); h.textContent = 'اليوم ' + d.day + ' — ' + d.used + ' ساعة';
      var ul = document.createElement('ul');
      Object.keys(merged).forEach(function (n) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="slot">' + merged[n] + ' ساعة</span>';
        li.appendChild(document.createTextNode(n));
        ul.appendChild(li);
      });
      div.appendChild(h); div.appendChild(ul); box.appendChild(div);
    });
  }
  $('add').onclick = function () {
    var name = $('name').value.trim();
    var hours = parseFloat($('hours').value);
    var weight = parseFloat($('weight').value);
    if (!name || !(hours > 0)) { $('name').focus(); return; }
    state.subjects.push({ name: name, hours: hours, weight: weight });
    $('name').value = ''; save(); renderList();
  };
  $('build').onclick = function () {
    state.daily = Math.max(0.5, parseFloat($('daily').value) || 4);
    state.days = Math.max(1, parseInt($('days').value, 10) || 5);
    save(); renderPlan();
  };
  $('clear').onclick = function () {
    state = { subjects: [], daily: 4, days: 5 }; save(); renderList(); $('plan').innerHTML = '';
  };
  $('daily').value = state.daily; $('days').value = state.days;
  renderList(); renderPlan();
})();
