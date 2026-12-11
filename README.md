# JavaScript-Revision-Questions_Solving_Practices
A collection of JavaScript revision notes, practice questions, coding challenges, and problem-solving exercises. Covers JavaScript fundamentals, core concepts, advanced topics, and hands-on coding practice to strengthen programming skills and improve logical thinking.

## Day 1 – Variables, Hoisting & TDZ

**1. Variables:** Variables are containers used to store data. JavaScript provides three keywords to declare variables: `var`, `let`, and `const`. `var` is function-scoped and allows redeclaration and reassignment. `let` is block-scoped and allows reassignment but not redeclaration in the same scope. `const` is block-scoped and does not allow reassignment or redeclaration. It must be initialized during declaration.

**2. Hoisting:** Hoisting is JavaScript's behavior of processing variable declarations before code execution. Variables declared with `var` are initialized with `undefined`, whereas `let` and `const` remain uninitialized until their declaration is executed.

**3. Temporal Dead Zone (TDZ):** TDZ is the period between entering a variable's scope and its initialization. It applies to `let` and `const`. Accessing these variables before initialization results in a `ReferenceError`.

**Key Takeaway:** Prefer `const` by default, use `let` when reassignment is required, and avoid `var` in modern JavaScript.