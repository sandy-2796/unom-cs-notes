---
sidebar_position: 4
title: "C++ Manipulators, Symbolic Constants & Separators"
description: "C++ output manipulators (endl, setw), symbolic constants using const and enum (local and extern), and C++ separators/punctuators."
---

# C++ Manipulators, Symbolic Constants & Separators

```mermaid
flowchart TD
    Root["Formatting, Constants & Punctuators"] --> M["1. C++ Manipulators"]
    Root --> SC["2. Symbolic Constants"]
    Root --> S["3. C++ Separators"]
    M --> M1["endl (newline + flush)"]
    M --> M2["setw (field width)"]
    SC --> SC1["const keyword"]
    SC --> SC2["enum keyword"]
    S --> S1["Brackets, Braces, Semicolon, Comma, etc."]
```

---

## 1. C++ Manipulators <span className="badge-5m">5 MARKS</span>

### Definition <span className="badge-2m">2 MARKS</span>

- Manipulators are used to change the format of the data display.

### Commonly Used Manipulators

#### 1. `endl`

- This manipulator has the same functionality as `'\n'` (newline character), but this also **flushes the output stream**.

```cpp
cout << "Hello" << endl << "World";
```

#### 2. `setw`

- This manipulator changes the width of the next input/output field.

```cpp
#include <iostream.h>
#include <iomanip.h>
#include <conio.h>

void main()
{
    clrscr();
    cout << setw(6) << 42 << endl;
    getch();
}
```

:::tip[Modern C++ Note]
In standard C++, include `<iostream>` and `<iomanip>`, use `using namespace std;`, and replace `void main()` with `int main()` returning `0` (omitting `clrscr()` and `getch()`).
:::

#### Output Comparison

| Case | Visual Output (6-character width) | Alignment Behaviour |
| :--- | :--- | :--- |
| With `setw(6)` | `_ _ _ _ 4 2` | Allocates 6-character width for `42` (right-aligned) |
| Without `setw(6)` | `4 2` | Printed immediately from the left corner |

---

## 2. Symbolic Constants <span className="badge-5m">5 MARKS</span>

- A **symbolic constant** is a name given to a constant literal value.
- In C++, we have **2 ways** of creating a symbolic constant:
  1. First, the `const` keyword is used to represent a symbolic constant.
  2. Second, the `enum` keyword is also used to represent a symbolic constant.

### Examples

1. Using `const`:

```cpp
const int size = 10;
```

2. Using `enum`:

```cpp
enum { x, y, z };
```

Here, integral constants are assigned to `{0, 1, 2}` by default. It means:
- `const int x = 0;`
- `const int y = 1;`
- `const int z = 2;`

### Local vs. Global Symbolic Constants

- **To declare a symbolic constant as local:**

```cpp
const int size = 10; // local declaration of constant
```

- **To use `const` as global**, the keyword `extern` is used:

```cpp
extern const int size = 10; // global declaration of constant
```

- This value also cannot be changed during the execution of the program.

---

## 3. C++ Separators <span className="badge-5m">5 MARKS</span>

### Definition <span className="badge-2m">2 MARKS</span>

- Separators are any delimiters or characters that separate the elements used in the program.
- Used to divide one field from another field.

### Commonly Used Punctuators (Separators) in C++

| # | Separator | Symbol | Purpose |
| :-: | :--- | :---: | :--- |
| 1 | Brackets | `[ ]` | Indicate single and multidimensional array subscripts. |
| 2 | Parentheses | `( )` | Indicate function calls and parameters; also used in expressions. |
| 3 | Braces | `{ }` | Mark the start and end of a block of code or function. |
| 4 | Comma | `,` | Used to separate values, variables, or arguments. |
| 5 | Semicolon | `;` | Used as a statement terminator. |
| 6 | Colon | `:` | Indicates a labelled statement. |
| 7 | Asterisk | `*` | Used for pointer declaration. |
| 8 | Ellipsis | `...` | Represents a variable formal argument list in a function prototype. |
| 9 | Equal sign | `=` | Used for variable initialization and assignment expressions. |
| 10 | Pound sign | `#` | Used for preprocessor directives. |

**Examples:**

```cpp
int a, b;     // here comma (,) and semicolon (;) are used.
char str[20]; // here [] brackets are used.
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Manipulators:** Format data display—`endl` inserts a newline and flushes the output buffer, while `setw(n)` sets the minimum field width for the next output value.
- **Symbolic Constants:** Named fixed values created using either `const` (e.g., `const int size = 10;`) or `enum` (e.g., `enum { x, y, z };` assigning `0, 1, 2` by default).
- **Local vs. Global `const`:** `const` is local/internal by default; prefix with `extern` (`extern const int size = 10;`) to share globally across files.
- **Separators (Punctuators):** Delimiters such as `[ ]`, `( )`, `{ }`, `,`, `;`, `:`, `*`, `...`, `=`, and `#` divide fields, statements, and blocks in C++.

</details>
