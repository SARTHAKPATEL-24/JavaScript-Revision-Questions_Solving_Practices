# JavaScript-Revision-Questions_Solving_Practices
A collection of JavaScript revision notes, practice questions, coding challenges, and problem-solving exercises. Covers JavaScript fundamentals, core concepts, advanced topics, and hands-on coding practice to strengthen programming skills and improve logical thinking.

## Day 1 – Variables, Hoisting & TDZ

**1. Variables:** Variables are containers used to store data. JavaScript provides three keywords to declare variables: `var`, `let`, and `const`. `var` is function-scoped and allows redeclaration and reassignment. `let` is block-scoped and allows reassignment but not redeclaration in the same scope. `const` is block-scoped and does not allow reassignment or redeclaration. It must be initialized during declaration.

**2. Hoisting:** Hoisting is JavaScript's behavior of processing variable declarations before code execution. Variables declared with `var` are initialized with `undefined`, whereas `let` and `const` remain uninitialized until their declaration is executed.

**3. Temporal Dead Zone (TDZ):** TDZ is the period between entering a variable's scope and its initialization. It applies to `let` and `const`. Accessing these variables before initialization results in a `ReferenceError`.

**Key Takeaway:** Prefer `const` by default, use `let` when reassignment is required, and avoid `var` in modern JavaScript.


## Day 2 – JavaScript Data Types & Type Conversion

**1. JavaScript Data Types:** JavaScript data types are divided into two categories: Primitive and Non-Primitive (Reference) Data Types. Primitive types include Number (integers and floats), String, Boolean, Null, Undefined, Symbol, and BigInt. Non-Primitive types include Objects (key-value pairs), Arrays (ordered collections of values), and Functions (reusable blocks of code).

**2. Working with Data Types:** Numbers are used for mathematical operations, while Strings represent text using single quotes, double quotes, or backticks. String concatenation combines multiple strings using the `+` operator, whereas Template Literals use backticks and `${}` to insert variables and expressions dynamically. Boolean stores `true` or `false`, Null represents an intentional empty value, Undefined represents a declared variable without an assigned value, Symbol creates unique values, and BigInt handles very large integers.

**3. Objects, Arrays & Functions:** Objects store data in key-value pairs and allow accessing, adding, and modifying properties. Arrays store ordered collections of values and support indexing and length operations. Functions are reusable blocks of code that perform specific tasks and can return values. The `typeof` operator is used to check data types. Important exceptions: `typeof null` returns `"object"`, `typeof []` returns `"object"`, and `typeof function` returns `"function"`.

**4. Type Conversion & Type Coercion:** Type Casting means manually converting one data type into another using methods like `parseInt()`, `parseFloat()`, `Number()`, and the unary `+` operator. Type Coercion means JavaScript automatically converts data types during certain operations. For example, the `+` operator can combine strings, while `-` performs numeric conversion. Boolean, Null, and Undefined also behave differently during arithmetic operations.

**5. JavaScript String Methods:**

JavaScript provides several built-in string methods and operations to access characters, find text, extract substrings, compare, and modify strings.

- **Character Access:** `Accessing_character`, `charAt()`, `charCodeAt()` – Access characters or get their Unicode values.
- **String Length:** `length` – Returns the total number of characters.
- **Combining Strings:** `concat()` – Joins two or more strings.
- **Checking Strings:** `endsWith()`, `startsWith()`, `includes()` – Check whether a string ends, starts, or contains specific text.
- **Searching Strings:** `indexOf()`, `lastIndexOf()`, `search()`, `match()` – Find text, positions, or matching patterns.
- **Extracting Strings:** `slice()`, `substr()`, `substring()` – Extract a portion of a string.
- **Modifying Strings:** `replace()` – Replaces specified text with another value.
- **Repeating Strings:** `repeat()` – Repeats a string a specified number of times.
- **Splitting Strings:** `split()` – Converts a string into an array.
- **Changing Case:** `toLowerCase()`, `toUpperCase()` – Converts strings into lowercase or uppercase.
- **Removing Spaces:** `trim()` – Removes whitespace from both ends of a string.

**Key Takeaway:** JavaScript strings are immutable, meaning string methods return a new string instead of changing the original string.