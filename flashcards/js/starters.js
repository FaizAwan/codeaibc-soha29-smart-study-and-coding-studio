// Built-in starter library: 20 decks across coding, STEM, humanities and school levels.
// Each deck has a subject and a level so the Study level and Subject filters work.
// Cards with a `code` field render in a dark monospace code block.
const Starters = (() => {
  const DECKS = [
    // ---------- Coding & Programming (Major Focus) ----------
    {
      id: 'py-core', name: 'Python Syntax & Output', subject: 'Python', level: 'Coding / Tech',
      cards: [
        { term: 'Output of: print(2 ** 3)', definition: '8', code: 'print(2 ** 3)' },
        { term: 'Output of: print(7 // 2)', definition: '3', code: 'print(7 // 2)' },
        { term: 'Output of: print("ab" * 3)', definition: 'ababab', code: 'print("ab" * 3)' },
        { term: 'Output of: print([1, 2, 3][-1])', definition: '3', code: 'print([1, 2, 3][-1])' },
        { term: 'What does len("hello") return?', definition: '5', code: 'print(len("hello"))' },
        { term: 'Output of this list comprehension?', definition: '[0, 1, 4]', code: 'print([x * x for x in range(3)])' },
        { term: 'What is a list comprehension?', definition: 'A concise way to build a list by looping and filtering in one expression' },
        { term: 'Common pitfall: mutable default argument', definition: 'Default lists are shared between calls, so use None and create a new list inside the function', code: 'def add(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket' },
        { term: 'What does a generator with yield do?', definition: 'Produces values lazily, one at a time, keeping its state between calls' }
      ]
    },
    {
      id: 'js-core', name: 'JavaScript & TypeScript Essentials', subject: 'JavaScript & TypeScript', level: 'Coding / Tech',
      cards: [
        { term: 'Output of: console.log(typeof null)', definition: 'object', code: 'console.log(typeof null)' },
        { term: 'Output of: console.log(0.1 + 0.2 === 0.3)', definition: 'false', code: 'console.log(0.1 + 0.2 === 0.3)' },
        { term: 'Output of: console.log([1, 2] + [3])', definition: '1,23', code: 'console.log([1, 2] + [3])' },
        { term: 'Output of: console.log(Math.max())', definition: '-Infinity', code: 'console.log(Math.max())' },
        { term: 'What is a closure?', definition: 'A function that remembers variables from the scope where it was created', code: 'function counter() {\n  let n = 0;\n  return () => ++n;\n}' },
        { term: 'What does async/await do?', definition: 'Lets you write asynchronous Promise code that reads like synchronous code' },
        { term: 'What does const prevent?', definition: 'Reassigning the binding. Objects it points to can still change' },
        { term: 'What is a TypeScript union type?', definition: 'A type that can be one of several types, written with |', code: 'let id: string | number = 42;' },
        { term: 'Output of: [..."abc"].reverse().join("")', definition: 'cba', code: 'console.log([..."abc"].reverse().join(""))' }
      ]
    },
    {
      id: 'c-cpp', name: 'C & C++ Pointers and Memory', subject: 'C & C++', level: 'Coding / Tech',
      cards: [
        { term: 'What does & return on a variable?', definition: 'The memory address of the variable' },
        { term: 'What does * do on a pointer?', definition: 'Dereferences it: accesses the value stored at that address' },
        { term: 'Output of this C snippet?', definition: '10', code: 'int x = 10;\nint *p = &x;\nprintf("%d", *p);' },
        { term: 'What does delete free in C++?', definition: 'Memory allocated with new' },
        { term: 'Stack vs heap', definition: 'Stack: automatic, fast, small. Heap: manual or smart-pointer managed, large' },
        { term: 'Common bug: buffer overflow', definition: 'Writing past the end of an array, which can corrupt memory or crash' },
        { term: 'What does a smart pointer like unique_ptr do?', definition: 'Owns a heap object and frees it automatically when it goes out of scope' },
        { term: 'What does const int *p mean?', definition: 'Pointer to a constant int: the value cannot be changed through p' }
      ]
    },
    {
      id: 'java-csharp', name: 'Java & C# Object-Oriented Programming', subject: 'Java & C#', level: 'Coding / Tech',
      cards: [
        { term: 'What is encapsulation?', definition: 'Hiding internal state and exposing behaviour through methods' },
        { term: 'What is polymorphism?', definition: 'One interface, many implementations chosen at runtime' },
        { term: 'Java: what does final on a variable mean?', definition: 'It can be assigned only once' },
        { term: 'Output of this Java snippet?', definition: '5', code: 'int a = 2, b = 3;\nSystem.out.println(a + b);' },
        { term: 'C#: what is an interface?', definition: 'A contract listing members a class must implement' },
        { term: 'What is the difference between == and .equals() in Java?', definition: '== compares references, .equals() compares content (for objects)' },
        { term: 'C#: what does async Task return?', definition: 'A task representing asynchronous work that may return no value' },
        { term: 'What is an abstract class?', definition: 'A class that cannot be instantiated and may contain unimplemented methods' }
      ]
    },
    {
      id: 'sql-db', name: 'SQL & Databases', subject: 'SQL & Databases', level: 'Coding / Tech',
      cards: [
        { term: 'What does SELECT do?', definition: 'Reads rows from one or more tables' },
        { term: 'What does a PRIMARY KEY guarantee?', definition: 'Each row is unique and never NULL' },
        { term: 'What does a LEFT JOIN return?', definition: 'All rows from the left table plus matches from the right (NULL if none)' },
        { term: 'Clause that filters groups after aggregation', definition: 'HAVING' },
        { term: 'Output concept: what does COUNT(*) include?', definition: 'Every row, including rows with NULL values' },
        { term: 'What does a FOREIGN KEY enforce?', definition: 'Referential integrity: the value must exist in the referenced table' },
        { term: 'What is an index for?', definition: 'Speeds up lookups at the cost of extra storage and slower writes' },
        { term: 'What does ACID stand for?', definition: 'Atomicity, Consistency, Isolation, Durability' },
        { term: 'Query: get names of users with orders', definition: 'A JOIN or EXISTS on the orders table', code: 'SELECT u.name\nFROM users u\nJOIN orders o ON o.user_id = u.id;' }
      ]
    },
    {
      id: 'web-html-css', name: 'HTML, CSS & Web Basics', subject: 'HTML/CSS & Web', level: 'Coding / Tech',
      cards: [
        { term: 'What does the <meta viewport> tag do?', definition: 'Controls page scaling on mobile devices for responsive layouts' },
        { term: 'Difference between display:flex and display:grid?', definition: 'Flex lays out items in one direction. Grid lays out rows and columns together' },
        { term: 'What does box-sizing: border-box do?', definition: 'Width and height include padding and border' },
        { term: 'What is a CSS media query for?', definition: 'Applies styles only when a condition matches, such as screen width', code: '@media (max-width: 640px) {\n  .menu { display: none; }\n}' },
        { term: 'What does the "alt" attribute on <img> do?', definition: 'Describes the image for screen readers and when it fails to load' },
        { term: 'What is semantic HTML?', definition: 'Tags like <nav>, <main>, <article> that describe meaning, not just looks' },
        { term: 'What does CSS specificity decide?', definition: 'Which rule wins when several rules target the same element' },
        { term: 'What does fetch() return?', definition: 'A Promise that resolves to a Response object' }
      ]
    },
    {
      id: 'dsa-core', name: 'Data Structures & Algorithms (University)', subject: 'Data Structures & Algorithms', level: 'University',
      cards: [
        { term: 'What is Big-O notation?', definition: 'Describes how running time or memory grows with input size' },
        { term: 'Binary search: time complexity', definition: 'O(log n)' },
        { term: 'Merge sort: average time complexity', definition: 'O(n log n)' },
        { term: 'Hash table lookup: average time complexity', definition: 'O(1)' },
        { term: 'Bubble sort: worst-case time complexity', definition: 'O(n²)' },
        { term: 'Dijkstra: used for', definition: 'Shortest paths from one source in a graph with non-negative edge weights' },
        { term: 'What is recursion?', definition: 'A function that solves a problem by calling itself on a smaller input' },
        { term: 'Stack data structure order', definition: 'Last In, First Out (LIFO)' },
        { term: 'Queue data structure order', definition: 'First In, First Out (FIFO)' },
        { term: 'Common pitfall: missing base case', definition: 'Recursion never stops and causes a stack overflow', code: 'def fact(n):\n    return n * fact(n - 1)  # no base case!' }
      ]
    },

    // ---------- University & STEM ----------
    {
      id: 'calc-linalg', name: 'Calculus & Linear Algebra', subject: 'Calculus & Linear Algebra', level: 'University',
      cards: [
        { term: 'Derivative of x^n', definition: 'n·x^(n-1)' },
        { term: 'Derivative of sin(x)', definition: 'cos(x)' },
        { term: 'Derivative of e^x', definition: 'e^x' },
        { term: 'Integral of 1/x', definition: 'ln|x| + C' },
        { term: 'What is the chain rule?', definition: 'd/dx f(g(x)) = f′(g(x))·g′(x)' },
        { term: 'What is the determinant of a 2×2 matrix [[a,b],[c,d]]?', definition: 'ad − bc' },
        { term: 'What is an eigenvalue?', definition: 'A scalar λ such that Av = λv for some nonzero vector v' },
        { term: 'When is a matrix invertible?', definition: 'When its determinant is nonzero' }
      ]
    },
    {
      id: 'physics', name: 'Physics: Mechanics & Electromagnetism', subject: 'Physics', level: 'University',
      cards: [
        { term: "Newton's second law", definition: 'F = m·a' },
        { term: 'Kinetic energy formula', definition: 'KE = ½ m v²' },
        { term: "Ohm's law", definition: 'V = I·R' },
        { term: 'What is the unit of magnetic flux?', definition: 'Weber (Wb)' },
        { term: 'Faraday\'s law says…', definition: 'A changing magnetic flux induces an EMF in a circuit' },
        { term: 'Momentum formula', definition: 'p = m·v' },
        { term: 'Speed of light in vacuum (approx.)', definition: '3 × 10⁸ m/s' }
      ]
    },
    {
      id: 'chemistry', name: 'Organic & General Chemistry', subject: 'Chemistry', level: 'University',
      cards: [
        { term: 'What is Avogadro\'s number?', definition: 'About 6.022 × 10²³ particles per mole' },
        { term: 'What is pH 7 at 25°C?', definition: 'Neutral' },
        { term: 'Functional group of alcohols', definition: '–OH (hydroxyl group)' },
        { term: 'Functional group of carboxylic acids', definition: '–COOH' },
        { term: 'What is an isomer?', definition: 'Molecules with the same formula but different arrangement of atoms' },
        { term: 'What does a catalyst do?', definition: 'Speeds up a reaction without being consumed' }
      ]
    },
    {
      id: 'cell-bio', name: 'Cell & Molecular Biology', subject: 'Biology', level: 'University',
      cards: [
        { term: 'Mitochondria', definition: "Organelle that produces most of the cell's ATP energy" },
        { term: 'Ribosome', definition: 'Structure where proteins are built from mRNA' },
        { term: 'What is the central dogma?', definition: 'DNA → RNA → protein' },
        { term: 'Osmosis', definition: 'Movement of water across a membrane toward higher solute concentration' },
        { term: 'What does mRNA carry?', definition: 'A copy of genetic code from DNA to the ribosome' },
        { term: 'Photosynthesis light reaction output', definition: 'ATP, NADPH and oxygen' }
      ]
    },
    {
      id: 'os-net', name: 'Operating Systems & Computer Networks', subject: 'Operating Systems & Networks', level: 'University',
      cards: [
        { term: 'What is a process?', definition: 'A running program with its own memory and resources' },
        { term: 'What is a deadlock?', definition: 'Processes wait forever for resources held by each other' },
        { term: 'What does a paging system solve?', definition: 'Lets processes use non-contiguous memory by splitting it into fixed pages' },
        { term: 'TCP vs UDP', definition: 'TCP is reliable and connection-based. UDP is faster with no delivery guarantee' },
        { term: 'What does DNS do?', definition: 'Translates domain names into IP addresses' },
        { term: 'OSI layer for routing', definition: 'Network layer (layer 3)' },
        { term: 'What does HTTP status 404 mean?', definition: 'The requested resource was not found' }
      ]
    },

    // ---------- School, Humanities & General ----------
    {
      id: 'school-bio', name: 'Biology Basics (High School)', subject: 'Biology', level: 'High School',
      cards: [
        { term: 'Nucleus', definition: "Membrane-bound organelle that holds the cell's DNA" },
        { term: 'Photosynthesis', definition: 'Process plants use to turn light, water and CO₂ into glucose' },
        { term: 'What is a food chain?', definition: 'A sequence showing who eats whom, starting with producers' },
        { term: 'Cell wall is found in', definition: 'Plants, fungi and bacteria' }
      ]
    },
    {
      id: 'school-math', name: 'Core Maths Facts (School)', subject: 'Mathematics', level: 'School',
      cards: [
        { term: 'What is a prime number?', definition: 'A number greater than 1 with exactly two factors: 1 and itself' },
        { term: 'What is the area of a triangle?', definition: '(base × height) ÷ 2' },
        { term: 'What is a percentage?', definition: 'A number out of 100, written with the % sign' },
        { term: 'Pythagorean theorem', definition: 'a² + b² = c² for a right-angled triangle' },
        { term: 'What is 15% of 200?', definition: '30' }
      ]
    },
    {
      id: 'world-history', name: 'World History Key Facts', subject: 'World History', level: 'High School',
      cards: [
        { term: 'When did World War I start?', definition: '1914' },
        { term: 'When did World War II end?', definition: '1945' },
        { term: 'What was the League of Nations?', definition: 'An international organisation formed after WWI to keep peace' },
        { term: 'What was the Treaty of Versailles?', definition: 'The 1919 peace treaty that ended WWI with Germany' },
        { term: 'When did the French Revolution begin?', definition: '1789' }
      ]
    },
    {
      id: 'economics', name: 'Macro & Microeconomics', subject: 'Economics', level: 'University',
      cards: [
        { term: 'What is opportunity cost?', definition: 'The value of the next best alternative you give up' },
        { term: 'What is GDP?', definition: 'Total market value of all final goods and services produced in a country' },
        { term: 'Law of demand', definition: 'When price rises, quantity demanded falls (all else equal)' },
        { term: 'What is inflation?', definition: 'A sustained rise in the general price level' },
        { term: 'What is elasticity?', definition: 'How much quantity responds to a change in price' }
      ]
    },
    {
      id: 'english', name: 'English Grammar & Writing', subject: 'English', level: 'School',
      cards: [
        { term: 'What is a noun?', definition: 'A word that names a person, place, thing or idea' },
        { term: 'What is the subjunctive mood used for?', definition: 'Wishes, hypotheticals and demands, e.g. "I wish he were here"' },
        { term: 'Passive voice example', definition: '"The ball was thrown by Sam" (object becomes subject)' },
        { term: 'What is a metaphor?', definition: 'A direct comparison without using like or as' },
        { term: 'Its vs It\'s', definition: '"Its" is possessive, "it\'s" means "it is" or "it has"' }
      ]
    },
    {
      id: 'geography', name: 'World Geography', subject: 'Geography', level: 'School',
      cards: [
        { term: 'Longest river in the world (commonly cited)', definition: 'The Nile (some sources say the Amazon)' },
        { term: 'Largest ocean', definition: 'Pacific Ocean' },
        { term: 'What is a latitude line?', definition: 'An east-west imaginary line measuring north or south distance from the equator' },
        { term: 'What is a delta?', definition: 'Land formed where a river drops sediment at its mouth' },
        { term: 'Continent with the most countries', definition: 'Africa' }
      ]
    },
    {
      id: 'school-science', name: 'General Science (School)', subject: 'General Science', level: 'School',
      cards: [
        { term: 'What is the chemical symbol for gold?', definition: 'Au' },
        { term: 'What gas do plants absorb?', definition: 'Carbon dioxide' },
        { term: 'What is a solid, liquid or gas?', definition: 'States of matter' },
        { term: 'What force keeps planets in orbit?', definition: 'Gravity' }
      ]
    },
    {
      id: 'school-coding-intro', name: 'Intro to Programming Logic', subject: 'Programming Basics', level: 'School',
      cards: [
        { term: 'What is a variable?', definition: 'A named container that stores a value' },
        { term: 'What is a loop?', definition: 'A way to repeat a block of code while a condition holds' },
        { term: 'What is an algorithm?', definition: 'A step-by-step set of instructions to solve a problem' },
        { term: 'What is a boolean?', definition: 'A value that is either true or false' }
      ]
    }
  ];

  function list() {
    return DECKS.map(d => ({ id: d.id, name: d.name, subject: d.subject, level: d.level, count: d.cards.length }));
  }

  function levels() {
    return ['School', 'High School', 'University', 'Coding / Tech'];
  }

  function subjects(level) {
    const set = new Set();
    DECKS.forEach(d => { if (level === 'all' || d.level === level) set.add(d.subject); });
    return [...set].sort();
  }

  // Returns a fresh copy with new ids so the user can edit it safely.
  function build(id) {
    const d = DECKS.find(x => x.id === id);
    if (!d) return null;
    return {
      name: d.name,
      subject: d.subject,
      level: d.level,
      cards: d.cards.map(c => ({
        term: c.term,
        definition: c.definition,
        code: c.code || '',
        isCode: !!c.code
      }))
    };
  }

  // Used by "Add all starter decks".
  function ids() {
    return DECKS.map(d => d.id);
  }

  return { list, levels, subjects, build, ids };
})();