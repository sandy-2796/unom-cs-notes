---
sidebar_position: 3
title: "C++ Program Structure"
description: "Structure of a C++ program with class and without class, including headers, class declaration, member function definitions, and main()."
---

# C++ Program Structure <span className="badge-10m">10 MARKS</span>

- Programs are a sequence of instructions or statements. These statements are used to form the structure of a C++ program.
- C++ programming also provides the flexibility of writing a program **with or without a class** and its member function definitions.
- The C++ program structure is divided into **two types**.

```mermaid
flowchart TD
    Root["C++ program structure"] --> WithClass["(i) With class"]
    Root --> WithoutClass["(ii) Without class"]
```

---

## (i) Program Structure with Class <span className="badge-5m">5 MARKS</span>

```mermaid
flowchart TD
    A["Include files"] --> B["Class Declaration"]
    B --> C["Class function definition"]
    C --> D["Main function Program"]
```

1. C++ headers (Include files)
2. Class declaration
3. Member function definition (class function definition)
4. Main function

### Explanation

#### 1. C++ Headers <span className="badge-2m">2 MARKS</span>

- It contains information like prototypes, definitions, and library functions.
- Standard headers are specified in a program through the preprocessor directive `#include`.

#### 2. Class Declaration <span className="badge-2m">2 MARKS</span>

- Used to declare the class with member data and member functions.

#### 3. Member Function Definition <span className="badge-2m">2 MARKS</span>

- Used to define the functions declared globally or in the class.
- It is used when a program code is divided into small blocks.

#### 4. Main Function <span className="badge-2m">2 MARKS</span>

- It is the starting point of all C++ programs.
- This function is called by the operating system when your program is executed by the computer.
- Open brace `{` is the start of a code block.
- Close brace `}` is the end of a code block.
- It has two sub-sections:
  1. Local declaration
  2. Executable code

### Sample C++ Program (Using Class)

```cpp
#include <iostream.h>
#include <conio.h>

class add
{
public:
    int a; // Variable declaration
    int b;
    int c;
    void cal(int, int);
};

// Scope resolution operator (::)
void add::cal(int a, int b)
{
    c = a + b; // Assignment & arithmetic operators
    cout << "The added result is " << c; // Insertion operator
}

void main()
{
    clrscr();
    add a1;
    a1.cal(5, 6);
    getch();
}
```

:::tip[Modern C++ Note]
Standard C++ compilers (GCC, Clang, MSVC) use `<iostream>` and `int main()` instead of `<iostream.h>`, `<conio.h>`, `clrscr()`, `void main()`, and `getch()`:

```cpp
#include <iostream>
using namespace std;

class add {
public:
    int a, b, c;
    void cal(int x, int y);
};

void add::cal(int x, int y) {
    c = x + y;
    cout << "The added result is " << c;
}

int main() {
    add a1;
    a1.cal(5, 6);
    return 0;
}
```
:::

---

## (ii) A Simple C++ Structure (Without Class) <span className="badge-5m">5 MARKS</span>

```mermaid
flowchart TD
    Doc["Documentation section"] --> Header["Header file section"]
    Header --> Global["Global declaration section"]
    Global --> MainSec
    subgraph MainSec["Main function section"]
        direction TB
        Decl["Declaration part"] --> Exec["Execution part"]
    end
    MainSec --> UDF["User-defined function section"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Two Program Structures:** C++ supports programs **with a class** (OOP style) and **without a class** (procedural style).
- **4 Sections (With Class):** (1) C++ headers (`#include`), (2) Class declaration, (3) Member function definition (often using `::`), and (4) `main()` function.
- **Role of `main()`:** Execution always starts at `main()`, called by the OS, containing local declarations and executable statements inside `{ ... }`.
- **Sections (Without Class):** Documentation section → Header file section → Global declaration section → Main function section (Declaration + Execution) → User-defined function section.

</details>
