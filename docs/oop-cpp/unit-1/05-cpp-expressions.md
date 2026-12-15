---
sidebar_position: 5
title: "C++ Expressions"
description: "Definition of C++ expressions and the 8 expression types: Constant, Integer, Float, Pointer, Relational, Logical, Bitwise, and Assignment expressions."
---

# C++ Expressions <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

- An expression is a combination of operators, constants, and variables arranged as per the language rules.
- It means a combination of operators and operands.
- **General form:** `(operand1) (operator) (operand2)`
- **Example:** `a + b`

---

## Types of C++ Expressions

C++ supports **8 expressions**:

```mermaid
flowchart TD
    Root["C++ Expressions (8 Types)"] --> E1["1. Constant Expression"]
    Root --> E2["2. Integer Expression"]
    Root --> E3["3. Float Expression"]
    Root --> E4["4. Pointer Expression"]
    Root --> E5["5. Relational Expression"]
    Root --> E6["6. Logical Expression"]
    Root --> E7["7. Bitwise Expression"]
    Root --> E8["8. Assignment Expression"]
    E8 --> E81["8.1 Chained Assignment"]
    E8 --> E82["8.2 Embedded Assignment"]
    E8 --> E83["8.3 Compound Assignment"]
```

### 1. Constant Expression

Contains only constant values.

```cpp
int a = 5;
```

### 2. Integer Expression

Produces only an integer value.

```cpp
(x + y) * 2
```

### 3. Float Expression

Produces floating-point values.

```cpp
x + 3.5
```

### 4. Pointer Expression

Produces address values.

```cpp
&x
```

### 5. Relational Expression

Produces a Boolean value (`true`/`false`).

```cpp
(a > b)
```

### 6. Logical Expression

Combines 2 or more relational expressions and produces a Boolean result.

```cpp
(a > b) && (a > c)
```

### 7. Bitwise Expression

Manipulates the data at bit level.

```cpp
x >> 3
```

### 8. Assignment Expression <span className="badge-5m">5 MARKS</span>

It depends upon the value assigned to the variable.

#### 8.1. Chained Assignment

Same value assigned to more than 1 variable.

```cpp
a = b = c = 20;
```

#### 8.2. Embedded Assignment

An assignment expression is enclosed within another assignment.

```cpp
a = b + (c = 20);
```

#### 8.3. Compound Assignment

Combination of the assignment operator with a binary arithmetic operator (`+`, `-`, `*`, `/`, `%`).

```cpp
x += 10; // is same as x = x + 10;
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Expression Definition:** A valid combination of operators, constants, and variables (`operand1 operator operand2`, e.g., `a + b`).
- **Value-Type Expressions:** Constant (`5`), Integer (`(x + y) * 2`), Float (`x + 3.5`), and Pointer (`&x` producing a memory address).
- **Boolean & Bit-Level Expressions:** Relational (`a > b`) and Logical (`(a > b) && (a > c)`) yield `true`/`false`; Bitwise (`x >> 3`) operates at the bit level.
- **Assignment Subtypes:** **Chained** (`a = b = c = 20;`), **Embedded** (`a = b + (c = 20);`), and **Compound** (`x += 10;`).

</details>
