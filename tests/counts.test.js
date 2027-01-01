// The counts written in the docs and pages must match the data. Run: node tests/counts.test.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

global.window = global;
const files = [...read('index.html').matchAll(/src="(data\/[^"]+\.js)"/g)].map((m) => m[1]);
const perFile = {};
let BP;
files.forEach((f) => {
  const before = BP ? BP.scenarios.length : 0;
  require(path.join(ROOT, f));
  BP = global.BP;
  perFile[f] = BP.scenarios.length - before;
});

let bad = 0;
const check = (ok, msg) => { if (!ok) { bad++; console.log('FAIL ' + msg); } };
const says = (file, text) => check(read(file).includes(text), file + ' should say "' + text + '"');

const n = { scenarios: BP.scenarios.length, topics: BP.topics.length, stages: BP.stages.length, skills: BP.skills.length, links: BP.library.length };
const parts = files.filter((f) => /scenarios_\d/.test(f));
const onDisk = fs.readdirSync(path.join(ROOT, 'data')).filter((f) => /^scenarios_\d+\.js$/.test(f));
check(onDisk.length === parts.length, 'index.html should load every data/scenarios_*.js');
const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'];

says('CLAUDE.md', n.scenarios + ' scenarios in ' + n.topics + ' topics and ' + n.stages + ' stages, ' + n.skills + ' named skills');
says('CLAUDE.md', 'data/scenarios_1..' + parts.length + '.js');
says('CLAUDE.md', 'data/manners.js');
says('schematic.md', '**Stages** (' + n.stages + ')');
says('schematic.md', '**Topics** (' + n.topics + ')');
says('schematic.md', '**Skills** (' + n.skills + ')');
says('schematic.md', '**Scenarios** (' + n.scenarios + ' in `data/scenarios_1..' + parts.length + '.js`');
says('schematic.md', perFile['data/scenarios_4.js'] + ' manners in `data/scenarios_4.js`');
says('schematic.md', perFile['data/scenarios_5.js'] + ' family routines in `data/scenarios_5.js`');
says('schematic.md', '**Library** (' + n.links + ' links)');
says('schematic.md', BP.teach.length + ' practices');
says('index.html', 'Toolkit: ' + n.skills + ' skills');
says('teaching.html', (words[BP.teach.length] || BP.teach.length) + ' practices');

// Every id that points at something must exist, and ids must be unique.
const ids = (list) => new Set(list.map((x) => x.id));
const sc = ids(BP.scenarios), tp = ids(BP.topics), sk = ids(BP.skills), st = ids(BP.stages);
check(sc.size === n.scenarios, 'scenario ids must be unique');
BP.scenarios.forEach((s) => check(tp.has(s.topic) && s.b.every((b) => st.has(b)) && s.skills.every((k) => sk.has(k)) && s.skills.length, 'unknown id in scenario ' + s.id));
BP.topics.forEach((t) => check(t.skills.every((k) => sk.has(k)) && [...st].every((b) => t.st[b]), 'topic ' + t.id));
BP.library.forEach((l) => check(l.skills.every((k) => sk.has(k)) && l.topics.every((t) => tp.has(t)), 'unknown id in library link: ' + l.t));
BP.plans.forEach((p) => p.items.forEach((i) => i.scen.forEach((id) => check(sc.has(id), 'plan ' + p.id + ' names a missing scenario ' + id))));

console.log((bad ? bad + ' problem(s). ' : 'ok. ') + JSON.stringify(n));
process.exit(bad ? 1 : 0);
