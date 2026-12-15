---
sidebar_position: 6
title: "C++ Variables"
description: "Definition of C++ variables, naming rules, variable declaration syntax, assignment, and local vs. global scope."
---

# C++ Variables

## 1. Definition <span className="badge-2m">2 MARKS</span>

A variable refers to:
- A placeholder (container) of the value to be stored in memory.
- The value can be changed.
- Each variable has a specific type which determines the size and layout of the variable's memory.

---

## 2. Rules for Naming Variables <span className="badge-2m">2 MARKS</span>

1. Variable names can contain alphabetic characters, digits, and underscores (`_`).
2. The name cannot start with a digit.
3. **Case-sensitive:** Uppercase and lowercase letters are distinct.
4. A declared keyword cannot be used.

---

## 3. Declaration of Variable <span className="badge-5m">5 MARKS</span>

### Syntax

```cpp
data_type variable_1, variable_2, ... variable_n;
```

### Example

```cpp
int a;       // here 'int' is a data type and 'a' is a variable
int a, b, c; // multiple declarations
```

```mermaid
flowchart LR
    Decl["int a;"] --> Type["int -> data type"]
    Decl --> Var["a -> variable"]
```

---

## 4. Assigning Value to the Variable <span className="badge-2m">2 MARKS</span>

It is done with the help of the assignment operator (`=`).

### Syntax

```cpp
variable_name = value_or_expression;
```

### Example

```cpp
int a, b, c;
b = 10;
a = 5;     // assign the value 5 to the variable 'a'
c = a + b; // assign the expression to variable 'c'
```

---

## 5. Scope <span className="badge-5m">5 MARKS</span>

Scope is a region of the program where variables can be declared and accessed.

1. **Local:** Declared inside a function.
2. **Global:** Declared outside all functions.

```mermaid
flowchart TD
    Prog["C++ Program Scope"] --> Global["Global Scope (outside functions)"]
    Prog --> Local["Local Scope (inside a function)"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Variable:** A named memory container whose value can change, with size and layout determined by its data type.
- **Naming Rules:** Allowed characters are letters, digits, and `_`; cannot begin with a digit; case-sensitive; cannot be a C++ keyword.
- **Declaration & Assignment:** Declare using `data_type var1, var2;` and assign values or expressions using `=` (e.g., `a = 5; c = a + b;`).
- **Scope:** **Local** variables are declared inside a function (accessible only there), whereas **Global** variables are declared outside functions.

</details>
