// Manners and etiquette: renders the learning plans (#planList on index.html) and the teaching highlights (#teachList on teaching.html).
// Page text is built with textContent only, never innerHTML.
(function () {
  'use strict';
  function h(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = String(text);
    return el;
  }
  function titleOf(id) {
    var list = (window.BP && BP.scenarios) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].t;
    return id;
  }
  function stageName(stage) {
    var names = { K: 'Kindergarten', '12': 'Grades 1 to 2', '35': 'Grades 3 to 5', all: 'Any stage' };
    return names[stage] || stage;
  }

  function renderPlans(target) {
    (BP.plans || []).forEach(function (plan) {
      var card = h('article', 'card planCard');
      card.appendChild(h('h3', null, plan.icon + ' ' + plan.name));
      card.appendChild(h('p', 'hint', stageName(plan.stage) + '. ' + plan.goal));
      var ol = h('ol', 'planItems');
      plan.items.forEach(function (item) {
        var li = h('li', 'planItem');
        li.appendChild(h('strong', null, item.t));
        li.appendChild(h('p', null, item.d));
        if (item.scen && item.scen.length) {
          li.appendChild(h('p', 'note', 'Practise: ' + item.scen.map(titleOf).join(' · ')));
        }
        li.appendChild(h('p', 'note', 'You will know it is working when: ' + item.check));
        ol.appendChild(li);
      });
      card.appendChild(ol);
      target.appendChild(card);
    });
  }

  function renderTeach(target) {
    (BP.teach || []).forEach(function (sec, i) {
      var card = h('article', 'card teachCard');
      card.appendChild(h('h2', null, (i + 1) + '. ' + sec.t));
      card.appendChild(h('p', 'teachRule', sec.rule));
      card.appendChild(h('p', null, sec.why));
      var doList = h('ul', 'teachList');
      sec.do.forEach(function (d) { doList.appendChild(h('li', null, d)); });
      card.appendChild(h('p', 'note', 'Do this:'));
      card.appendChild(doList);
      card.appendChild(h('p', 'note', 'Avoid: ' + sec.avoid));
      var srcs = h('p', 'note', 'Sources: ');
      sec.src.forEach(function (s, j) {
        if (j) srcs.appendChild(document.createTextNode(' · '));
        var a = h('a', null, s.t);
        a.href = s.u;
        a.target = '_blank';
        a.rel = 'noopener';
        srcs.appendChild(a);
      });
      card.appendChild(srcs);
      target.appendChild(card);
    });
  }

  function init() {
    var plans = document.getElementById('planList');
    if (plans && window.BP) renderPlans(plans);
    var teach = document.getElementById('teachList');
    if (teach && window.BP) renderTeach(teach);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
