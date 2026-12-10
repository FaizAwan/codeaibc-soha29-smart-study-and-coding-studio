// Coding Q&A Explorer: searchable built-in bank of coding questions, language and topic filters,
// "Quiz Me on These", and a personal "My Coding Q&As" deck saved per account.
const CodingQA = (() => {
  const $ = id => document.getElementById(id);

  const LANGS = ['All', 'Python', 'JavaScript', 'C++', 'Java', 'C#', 'SQL', 'Go', 'Rust', 'Algorithms'];
  const TOPICS = ['All', 'Syntax', 'Output Prediction', 'OOP', 'Async/Memory', 'Big-O', 'Bugs'];

  // Built-in bank. Each item: lang, topic, q (question), a (answer), code (optional snippet).
  const BANK = [
    { lang: 'Python', topic: 'Output Prediction', q: 'What does this print?', a: '[0, 1, 4]', code: 'print([x * x for x in range(3)])' },
    { lang: 'Python', topic: 'Syntax', q: 'What is a list comprehension?', a: 'A concise way to build a list by looping and filtering in one expression' },
    { lang: 'Python', topic: 'Bugs', q: 'Why is a mutable default argument a bug?', a: 'The default list is created once and shared across calls', code: 'def add(x, bucket=[]):\n    bucket.append(x)\n    return bucket' },
    { lang: 'Python', topic: 'Syntax', q: 'What does yield do?', a: 'Makes a generator that produces values lazily, one at a time' },
    { lang: 'Python', topic: 'Output Prediction', q: 'Output of print(7 // 2)?', a: '3', code: 'print(7 // 2)' },
    { lang: 'JavaScript', topic: 'Output Prediction', q: 'Output of console.log(typeof null)?', a: 'object', code: 'console.log(typeof null)' },
    { lang: 'JavaScript', topic: 'Async/Memory', q: 'What is a closure?', a: 'A function that keeps access to variables from its creation scope', code: 'function counter() {\n  let n = 0;\n  return () => ++n;\n}' },
    { lang: 'JavaScript', topic: 'Async/Memory', q: 'What does async/await do?', a: 'Lets you write Promise-based async code that reads like synchronous code' },
    { lang: 'JavaScript', topic: 'Output Prediction', q: 'Output of console.log([1, 2] + [3])?', a: '1,23', code: 'console.log([1, 2] + [3])' },
    { lang: 'C++', topic: 'Async/Memory', q: 'What does delete free?', a: 'Memory allocated with new' },
    { lang: 'C++', topic: 'Syntax', q: 'What does const int *p mean?', a: 'A pointer to a constant int: the value cannot change through p' },
    { lang: 'C++', topic: 'Bugs', q: 'What is a buffer overflow?', a: 'Writing past the end of an array, which corrupts memory' },
    { lang: 'C++', topic: 'Output Prediction', q: 'Output of this snippet?', a: '10', code: 'int x = 10;\nint *p = &x;\ncout << *p;' },
    { lang: 'Java', topic: 'OOP', q: 'What is polymorphism?', a: 'One interface, many implementations chosen at runtime' },
    { lang: 'Java', topic: 'OOP', q: 'What is the difference between == and .equals()?', a: '== compares references, .equals() compares content' },
    { lang: 'Java', topic: 'Output Prediction', q: 'Output of this Java snippet?', a: '5', code: 'int a = 2, b = 3;\nSystem.out.println(a + b);' },
    { lang: 'C#', topic: 'OOP', q: 'What is an interface?', a: 'A contract listing members a class must implement' },
    { lang: 'C#', topic: 'Async/Memory', q: 'What does async Task return?', a: 'A task representing asynchronous work, with no result value' },
    { lang: 'SQL', topic: 'Syntax', q: 'What does a LEFT JOIN return?', a: 'All left-table rows plus matches from the right (NULL if none)' },
    { lang: 'SQL', topic: 'Syntax', q: 'Which clause filters groups after aggregation?', a: 'HAVING' },
    { lang: 'SQL', topic: 'Syntax', q: 'What does a PRIMARY KEY guarantee?', a: 'Each row is unique and never NULL' },
    { lang: 'SQL', topic: 'Output Prediction', q: 'What does COUNT(*) include?', a: 'Every row, including rows with NULL values' },
    { lang: 'Go', topic: 'Async/Memory', q: 'What is a goroutine?', a: 'A lightweight thread managed by the Go runtime, started with go' },
    { lang: 'Go', topic: 'Syntax', q: 'What does defer do?', a: 'Runs a function call when the surrounding function returns' },
    { lang: 'Rust', topic: 'Async/Memory', q: 'What does the borrow checker prevent?', a: 'Data races and use-after-free, checked at compile time' },
    { lang: 'Rust', topic: 'Syntax', q: 'What does let mut mean?', a: 'The variable binding can be reassigned or mutated' },
    { lang: 'Algorithms', topic: 'Big-O', q: 'Binary search: time complexity?', a: 'O(log n)' },
    { lang: 'Algorithms', topic: 'Big-O', q: 'Merge sort: average time complexity?', a: 'O(n log n)' },
    { lang: 'Algorithms', topic: 'Big-O', q: 'Hash table lookup: average time complexity?', a: 'O(1)' },
    { lang: 'Algorithms', topic: 'Bugs', q: 'What goes wrong without a base case in recursion?', a: 'The recursion never stops and overflows the stack', code: 'def fact(n):\n    return n * fact(n - 1)' }
  ];

  let filterLang = 'All';
  let filterTopic = 'All';
  let query = '';

  function matches(item) {
    if (filterLang !== 'All' && item.lang !== filterLang) return false;
    if (filterTopic !== 'All' && item.topic !== filterTopic) return false;
    if (!query) return true;
    const hay = (item.lang + ' ' + item.topic + ' ' + item.q + ' ' + item.a + ' ' + (item.code || '')).toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  }

  function renderChips() {
    const langs = $('qaLangChips');
    const topics = $('qaTopicChips');
    langs.innerHTML = '';
    topics.innerHTML = '';
    LANGS.forEach(l => langs.appendChild(chip(l, filterLang, v => { filterLang = v; render(); })));
    TOPICS.forEach(t => topics.appendChild(chip(t, filterTopic, v => { filterTopic = v; render(); })));
  }

  function chip(label, current, onPick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (label === current ? ' on' : '');
    b.textContent = label;
    b.addEventListener('click', () => onPick(label));
    return b;
  }

  function personalItems() {
    const deck = Builder.getDecks().find(d => d.name === 'My Coding Q&As');
    if (!deck) return [];
    return deck.cards.map(c => ({
      lang: c.lang || 'Custom',
      topic: c.topic || 'Syntax',
      q: c.term,
      a: c.definition,
      code: c.code || '',
      mine: true
    }));
  }

  function render() {
    renderChips();
    const results = $('qaResults');
    const items = [...BANK, ...personalItems()].filter(matches);
    $('qaCount').textContent = `${items.length} question(s)`;
    results.innerHTML = '';
    if (!items.length) {
      results.innerHTML = '<p class="muted">No matches. Try another keyword, or add your own Q&A below.</p>';
      return;
    }
    items.forEach((it, i) => {
      const card = document.createElement('div');
      card.className = 'qa-item';
      card.style.animationDelay = (i * 0.03) + 's';
      const head = document.createElement('div');
      head.className = 'qa-head';
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = it.lang;
      const tag2 = document.createElement('span');
      tag2.className = 'tag code';
      tag2.textContent = it.topic;
      head.appendChild(tag);
      head.appendChild(tag2);
      if (it.mine) {
        const m = document.createElement('span');
        m.className = 'tag';
        m.textContent = 'mine';
        head.appendChild(m);
      }
      const q = document.createElement('div');
      q.className = 'qa-q';
      q.textContent = it.q;
      const a = document.createElement('div');
      a.className = 'qa-a';
      a.textContent = it.a;
      card.appendChild(head);
      card.appendChild(q);
      if (it.code) {
        const pre = document.createElement('pre');
        pre.className = 'code-block code-block-inline';
        pre.textContent = it.code;
        card.appendChild(pre);
      }
      card.appendChild(a);
      results.appendChild(card);
    });
  }

  // Turns the current filtered results into a quiz deck.
  function quizMe() {
    const items = [...BANK, ...personalItems()].filter(matches);
    if (items.length < 2) {
      Gamify.toast('Need at least 2 matching Q&As to make a quiz.');
      return;
    }
    const cards = items.map(it => ({ term: it.q, definition: it.a, code: it.code || '', isCode: !!it.code }));
    Builder.addDeck({
      name: `Quiz: ${query || filterLang}`,
      subject: filterLang === 'All' ? 'Coding' : filterLang,
      level: 'Coding / Tech',
      cards
    });
    Gamify.toast(`Built a quiz from ${cards.length} Q&As`);
    document.querySelector('.tab[data-view="quiz"]').click();
  }

  // Saves a custom Q&A into the personal deck "My Coding Q&As".
  function addCustom(e) {
    e.preventDefault();
    const q = $('qaNewQ').value.trim();
    const a = $('qaNewA').value.trim();
    if (!q || !a) return;
    const code = $('qaNewCode').value.replace(/\s+$/, '');
    const lang = $('qaNewLang').value;
    const topic = $('qaNewTopic').value;
    Builder.addCardToNamedDeck('My Coding Q&As', 'Coding', 'Coding / Tech', {
      term: q, definition: a, code, isCode: !!code, lang, topic
    });
    $('qaAddForm').reset();
    Gamify.reward('addCard', $('qaAddForm'));
    Gamify.toast('Saved to "My Coding Q&As"');
    render();
  }

  function bindEvents() {
    $('qaSearch').addEventListener('input', e => { query = e.target.value; render(); });
    $('btnQuizMe').addEventListener('click', quizMe);
    $('qaAddForm').addEventListener('submit', addCustom);
    // Fill the language dropdown in the add form.
    const sel = $('qaNewLang');
    sel.innerHTML = '';
    LANGS.slice(1).forEach(l => {
      const o = document.createElement('option');
      o.value = l;
      o.textContent = l;
      sel.appendChild(o);
    });
    const topicSel = $('qaNewTopic');
    topicSel.innerHTML = '';
    TOPICS.slice(1).forEach(t => {
      const o = document.createElement('option');
      o.value = t;
      o.textContent = t;
      topicSel.appendChild(o);
    });
  }

  return { render, bindEvents };
})();