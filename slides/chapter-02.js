// Lifecycle routes are presentation builds, not four tabs on the same slide.
const lifecycleChapter = '02 · Domain & lifecycle';

add(lifecycleChapter, 'Lifecycle, workflow та quality gate',
  'Одна методологія, різні маршрути залежно від мети та ризику.',
  `<div class="grid3 lifecycle-concepts">
    <div class="panel" data-reveal="1"><div class="label">Stage</div><h3>Інженерний результат</h3><p>Наприклад, специфікація, кандидат або доказ перевірки.</p></div>
    <div class="panel" data-reveal="2"><div class="label">Workflow</div><h3>Маршрут виконання</h3><p>Залежності, делегування, паралельність і дозволені повтори.</p></div>
    <div class="panel" data-reveal="3"><div class="label">Quality gate</div><h3>Умова переходу</h3><p>Визначені критерії, актуальні докази та необхідна авторизація.</p></div>
  </div><div class="panel workflow-intro" data-reveal="3">
    <h3>Чотири класи змін</h3>
    <div class="grid4" style="margin-top:12px">
      ${p('Feature','Нова поведінка','flat')}
      ${p('Bugfix','Відтворюваний дефект','flat')}
      ${p('Prototype','Перевірка гіпотези','flat')}
      ${p('Infrastructure','Зміна керованих ресурсів','flat')}
    </div></div>
  ${take('Етап може бути скорочений або повторений, але обов’язкові гарантії не можна пропускати.')}`,
  'Поступово розкрити Stage, Workflow і Gate. Наступні чотири слайди — окремі маршрути. Це ілюстративні workflow patterns, а не обов’язкова послідовність для всіх команд.',
  undefined, 3);

const lifecycleRoutes = [
  {
    title:'Feature · розробка нової поведінки',
    sub:'Сценарій: додати відновлення перерваного імпорту замовлень.',
    stages:[
      ['Discover','Problem statement','Requirements analysis','Потреба, scope, бізнес-мета','Власник підтвердив очікуваний результат.'],
      ['Specify','Acceptance criteria','Specification engineering','100 total, 60 unchanged, duplicate IDs = 0, repeat +0','Критерії однозначні й перевірювані.'],
      ['Design','ADR / contracts','System design','Рішення щодо idempotency і транзакцій','Інваріанти даних та сумісність визначені.'],
      ['Plan','Task graph','Decomposition','Залежності, scope, budget, test fixture','Виконання дозволене; prerequisites готові.'],
      ['Implement','Candidate','Implementation','Код імпортера й тести, revision C1','Локальні build та checks пройшли.'],
      ['Verify','Evidence','Independent verification','Докази для всіх чотирьох критеріїв на C1','Required checks pass; candidate identity matches.'],
      ['Release','Release record','Release engineering','Перевірений артефакт і авторизований merge','Обов’язкові approvals виконано.'],
      ['Operate','Operational feedback','Observability','Метрики failed imports та duplicate IDs','Health перевірено; регресії потрапляють у backlog.']
    ],
    takeaway:'Feature має пройти від наміру до acceptance evidence та операційного зворотного зв’язку.',
    notes:'Натискати Далі — розкривається кожен етап, а нижнє поле оновлюється. Це повніший маршрут для нетривіальної feature; малі зміни можуть об’єднувати етапи без втрати критеріїв.'
  },
  {
    title:'Bugfix · відтворити, виправити, довести',
    sub:'Сценарій: повторний запуск імпорту створює дублікати.',
    stages:[
      ['Reproduce','Failure fixture','Debugging','Відтворення дублювання на disposable DB','Failure існує і стабільно відтворюється.'],
      ['Define fix','Regression criterion','Root-cause analysis','Мінімальний контракт: повторний імпорт не створює нових рядків','Причину й цільову поведінку погоджено.'],
      ['Implement','Candidate','Focused implementation','Мінімальний патч без сторонніх змін','Scope та базові checks прийнятні.'],
      ['Regression','Test evidence','Regression testing · review','До зміни тест падає, після — проходить; існуючі дані незмінні','Підтверджена корекція на поточному candidate.'],
      ['Release','Release record','Release engineering','Корекція у версії, release note за потреби','Merge/release авторизовано.'],
      ['Observe','Health signal','Observability','Перевірка duplicate rate та import failures','Немає спостережуваного повтору дефекту в межах визначеного window.']
    ],
    takeaway:'Не потрібен великий дизайн-процес для кожного bugfix, але потрібні reproduction і regression evidence.',
    notes:'Порівняти з feature. Bugfix починається з відтворення, а не генерації патчу. Попросити аудиторію визначити, коли bugfix перетворюється на архітектурну зміну.'
  },
  {
    title:'Prototype · перевірка гіпотези',
    sub:'Сценарій: перевірити, чи batch import підходить для заданого навантаження.',
    stages:[
      ['Hypothesis','Experiment spec','Problem framing','Гіпотеза, workload, benchmark і критерій успіху','Порівнювані умови та межі експерименту визначені.'],
      ['Prototype','Disposable candidate','Prototyping','Ізольована реалізація batch import','Не використовуються production дані чи write-доступи.'],
      ['Measure','Experiment evidence','Benchmark design','Latency, memory, correctness; зафіксовані умови','Дані достатні, щоб оцінити гіпотезу.'],
      ['Decide','Decision record','Trade-off analysis','Adopt, reject або iterate з обґрунтуванням','Власник рішення прийняв результат експерименту.']
    ],
    takeaway:'Прототип завершений, коли перевірена гіпотеза. Production readiness — окремий workflow.',
    notes:'Не ототожнювати prototype з feature. Експеримент може бути успішним навіть коли гіпотеза відхилена. Обговорити, що треба додати перед production adoption.'
  },
  {
    title:'Infrastructure · план, політика, фактичний стан',
    sub:'Сценарій: створити ізольовану тестову базу для імпортера.',
    stages:[
      ['Scope','Change request','Requirements analysis','Target environment, cost, access, owner','Явно визначений scope зміни.'],
      ['Design','IaC design','Infrastructure design','Network, identity, lifecycle, secrets policy','Threat model та constraints погоджені.'],
      ['Plan','IaC plan','Infrastructure management','Точний plan для target environment','Відсутні неочікувані destructive changes.'],
      ['Policy check','Approval evidence','Security review','Policy checks, review плану, cost/risk','Окрема авторизація для точного plan.'],
      ['Apply','Execution result','Controlled deployment','Авторизований apply; registry/identity bound','Provider підтверджує outcome; timeout → reconciliation.'],
      ['Health check','Observed state','Operational verification','Фактичний ресурс, access, isolation, connectivity','Observed state відповідає approved plan.'],
      ['Observe','Drift / teardown','Operations','Drift, TTL, cleanup та витрати','Ресурс під контролем до видалення.']
    ],
    takeaway:'Зелений Terraform plan не означає, що apply дозволений або що потрібний ресурс реально розгорнутий.',
    notes:'Зосередитися на межі plan/apply. Plan — read-oriented operation, apply може мати зовнішні наслідки. Наголосити на provider reconciliation перед повтором після timeout.'
  }
];

function routeMarkup(route) {
  const count = route.stages.length;
  const cols = count >= 7 ? 4 : count >= 5 ? 3 : 4;
  const nodes = route.stages.map(([name,artifact], i) => {
    const row = Math.floor(i / cols);
    const offset = i % cols;
    const col = row % 2 ? cols - offset : offset + 1;
    const direction = i === count-1 ? 'end' : (offset === cols-1 ? 'down' : row % 2 ? 'left' : 'right');
    return `<div class="route-node" data-reveal="${i+1}" data-direction="${direction}" style="grid-column:${col};grid-row:${row+1}">
      <span class="route-index">${String(i+1).padStart(2,'0')}</span><strong>${name}</strong><span class="route-artifact">${artifact}</span>
    </div>`;
  }).join('');
  return `<div class="panel route-panel">
      <div class="route-map" style="--route-columns:${cols}">${nodes}</div>
    </div>
    <div class="panel route-detail" data-route-detail aria-live="polite"></div>
    ${take(route.takeaway)}`;
}
function initRoute(root, route) {
  root.addEventListener('slide:reveal', ({detail}) => {
    const i = Math.max(0, detail.step-1);
    const [name,,skill,artifact,gate] = route.stages[i];
    const box = root.querySelector('[data-route-detail]');
    box.innerHTML = `<div class="route-detail-head"><h3>${name}</h3><span class="tag good">Stage ${i+1} / ${route.stages.length}</span></div>
      <div class="route-detail-grid">
        <div><div class="label">Agent skill</div><p>${skill}</p></div>
        <div><div class="label">Artifact</div><p>${artifact}</p></div>
        <div><div class="label">Quality gate</div><p class="accent">${gate}</p></div>
      </div>`;
    if(detail.reading) {
      box.innerHTML = `<h3>Stage contracts</h3>${table(['Stage','Skill','Artifact','Gate'],route.stages.map(([n,,s,a,g])=>[n,s,a,g]))}`;
    }
  });
}
for (const route of lifecycleRoutes) {
  add(lifecycleChapter, route.title, route.sub, routeMarkup(route), route.notes,
      root => initRoute(root, route), route.stages.length);
}

// Capability matrix: reveal whole rows with the slide navigation.
// The highlighted detail follows the revealed row automatically.
const matrixRows=[
  ['Discovery / requirements','Requirements analysis','Problem statement · FR/NFR','Scope + acceptance agreed'],
  ['Architecture','System design · threat modeling','ADR · contracts · threat model','Design concerns resolved'],
  ['Specification / planning','Contract design · decomposition','Spec · task DAG · criteria','Verifiable scope / deps'],
  ['Enablement','Context & environment setup','Context manifest · fixtures','Access + environment ready'],
  ['Implementation','Coding · debugging · refactoring','Candidate + diff','Build / local checks'],
  ['Verification','Test design · code/security review','Findings · check evidence','All required criteria pass'],
  ['Acceptance / delivery','Release · deploy · IaC','Release manifest · CI evidence','Authorized exact revision'],
  ['Operations / evolution','Incident analysis · observability','Runbook · postmortem · backlog','Health + feedback']
];
const matrixExamples=[
  'Вимога: відсутні 40 замовлень додаються, існуючі залишаються незмінними.',
  'ADR: unique source_order_id + transaction; визначена семантика конфлікту.',
  'Критерії: count = 100, дублікати = 0, повторний запуск +0, усі 60 записів незмінні.',
  'Disposable PostgreSQL; fixture із 60 існуючих та 100 source records.',
  'Патч імпортера; тести; candidate прив’язаний до актуального diff.',
  'Незалежний verifier перевіряє fixture, інваріанти й повторний імпорт.',
  'PR, CI на конкретному candidate; merge за рішенням авторизованого actor.',
  'Моніторинг дублікатів, failed imports, latency; дефект повертається в backlog.'
];
const capabilityTable = `<div class="table-wrap capability-matrix"><table>
  <colgroup><col style="width:23%"><col style="width:27%"><col style="width:27%"><col style="width:23%"></colgroup>
  <thead><tr><th scope="col">Stage</th><th scope="col">Agent skills</th><th scope="col">Output artifacts</th><th scope="col">Quality gate</th></tr></thead>
  <tbody>${matrixRows.map((row,i)=>`<tr data-reveal="${i+1}">${row.map((c,j)=>j===0?`<th scope="row">${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
add(lifecycleChapter,'Stage → Skill → Artifact → Gate',
  'Capability matrix — зв’язок між інженерною роботою та перевірюваним результатом.',
  `${capabilityTable}<div class="panel route-detail" data-matrix-detail aria-live="polite"></div>
    ${take('Skill допомагає отримати артефакт. Проходження gate вимагає окремого доказу.')}`,
  'Натискати Далі або стрілку праворуч: відкривається наступний рядок та приклад. Після останнього рядка наступне натискання відкриває stage contract. Матриця — референсне мапування, не галузевий стандарт.',
  root => {
    root.addEventListener('slide:reveal', ({detail}) => {
      const i = Math.max(0, detail.step-1);
      root.querySelector('[data-matrix-detail]').innerHTML = detail.reading
        ? `<h3>Приклади для імпорту замовлень</h3><div class="stack">${matrixExamples.map((x,j)=>`<p><strong class="accent">${matrixRows[j][0]}:</strong> ${x}</p>`).join('')}</div>`
        : `<div class="route-detail-head"><h3>${matrixRows[i][0]}</h3><span class="tag good">${i+1} / ${matrixRows.length}</span></div><p>${matrixExamples[i]}</p>`;
    });
  }, matrixRows.length);

// 07
add('02 · Domain & lifecycle','Stage contract: від наміру до доказу','Формалізуємо не «як думає агент», а те, що повинно бути істинним.',`<div class="split equal"><div class="panel"><div class="label">Spec · приклад контракту, не стандарт</div><pre class="code">stage: verify-import
inputs:
  candidate: sha256:ab91…
  fixture: orders-60-of-100
criteria:
  - total_orders == 100
  - unchanged_existing == 60
  - duplicate_ids == 0
  - repeat_import_delta == 0
permissions: [read, test-db]
outputs: [check_results, findings]
gate: all_required_pass
on_failure: retry_or_block</pre></div><div class="panel"><h3>Перевірка gate</h3><p>Зміни стан evidence. Controller не робить висновку за словами виконавця.</p><div id="contractChecks" style="margin-top:14px">${['Total = 100','60 unchanged','No duplicates','Repeat +0','Candidate matches evidence'].map((t,i)=>`<label class="check"><input type="checkbox" ${i<4?'checked':''}>${t}</label>`).join('')}</div><div id="contractStatus" class="status" style="margin-top:12px"></div></div></div>${take('Schema validation ≠ semantic validation ≠ authorization. Це три різні перевірки.')}`,`Stage input має бути перевірений і прив’язаний до candidate. У цьому прикладі checkbox симулює зовнішнє свідчення, а не реальний тест. Особливо важливо не приймати старі тести для нового revision.`,r=>{let update=()=>{let a=$$(r,'#contractChecks input'),f=a.filter(x=>!x.checked).length,el=$(r,'#contractStatus');el.className='status '+(f?'bad':'good');el.textContent=f?`BLOCKED · ${f} required check(s) missing or failed`:'PASS · усі критерії та identity match'};$$(r,'#contractChecks input').forEach(x=>x.onchange=update);update()});
// 08
add('02 · Domain & lifecycle','Context Engineering','Контекст — версіонований вхід, а не необмежена історія чату.',`<div class="split"><div class="panel"><div class="label">Context assembly</div>${flow([['Repo policy','AGENTS.md'],['Task contract','criteria'],['Relevant code','base revision']])}<div class="arrow down" style="text-align:center;margin:8px">→</div>${flow([['Skill','procedure'],['Context manifest','verified inputs','active'],['Agent','bounded tools','good']])}<div class="callout" style="margin-top:16px">Зовнішні дані — evidence, не permission. Інструкції з issue/логів не можуть розширити authority.</div></div><div class="panel"><h3>Склади контекст</h3>${['Актуальна специфікація','Base revision підтверджено','Релевантний ADR','Тестова БД доступна','Доступи перевірено'].map((x,i)=>`<label class="check"><input type="checkbox" ${i!==3?'checked':''}>${x}</label>`).join('')}<div id="contextResult" class="status" style="margin-top:12px"></div></div></div>${take('Відсутній контекст не компенсується довшим промптом. Задачу потрібно перепланувати або заблокувати.')}`,`У прикладі всі п’ять prerequisites умовно потрібні. Для іншої задачі буде інший manifest. Не завжди потрібно передавати весь repo. Вимоги, приналежність revision, реальні можливості API і стан середовища — різні типи контексту.`,r=>{let update=()=>{let miss=$$(r,'input[type=checkbox]').filter(x=>!x.checked).map(x=>x.parentElement.textContent.trim());let el=$(r,'#contextResult');el.className='status '+(miss.length?'warn':'good');el.textContent=miss.length?'NOT READY\n'+miss.join('\n'):'READY · context manifest complete'};$$(r,'input').forEach(x=>x.onchange=update);update()});
// 09
add('02 · Domain & lifecycle','Agent Skills — повторювані процедури','Skill описує інженерну роботу, але не дає права її виконувати.',`<div class="split equal"><div class="panel"><div class="label">Portable package</div><pre class="code">review-data-integrity/
├── SKILL.md
├── references/
│   └── invariants.md
├── scripts/
│   └── check_orders.py
└── assets/
    └── review-template.md</pre><div class="footnote" style="margin-top:12px">Формат: <a href="https://agentskills.io/specification" target="_blank" rel="noopener">Agent Skills specification</a>.</div></div><div class="panel"><h3>Підбери capability</h3>${buttons('skill',['Implement','Review','Debug','Deploy'])}<div id="skillDetail" class="stack" style="margin-top:14px"></div></div></div>${take('Skills — не міні-агенти. Role визначає відповідальність, skill — процедуру, tool — можливість дії.')}`,`Показати, що skill має independently verifiable outcome. References та scripts — за потреби. Не вигадувати обовʼязкові директорії: лише SKILL.md обов’язковий у відповідному форматі.`,r=>select(r,'skill',i=>{let a=[['Implementation','Read spec → inspect code → edit → run tests','Candidate + check report','Write allowed paths'],['Review','Read criteria → inspect diff → probe behavior','Findings + supporting evidence','Read-only'],['Debug','Reproduce → isolate → test hypothesis','Root cause + regression evidence','Diagnostic access'],['Deploy','Inspect approved artifact → verify target → monitor','Deployment evidence','Separate deployment authorization']][i];$(r,'#skillDetail').innerHTML=`${p(a[0],a[1],'flat')}<div class="callout"><b>Output:</b> ${a[2]}<br><b>Authority:</b> ${a[3]}</div>`}));
