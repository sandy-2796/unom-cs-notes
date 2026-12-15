---
sidebar_position: 8
title: "Control Structures in C++"
description: "Sequential, Selection/Branching (if, if-else, nested if-else, else-if ladder, switch, goto, break, continue), and Looping (while, do-while, for) control structures in C++."
---

# Control Structures in C++ <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

- These statements are used to specify the flow of action within the program control.
- These statements are used to form the order in which the program is to be executed.
- **Control structure** is the same as **Control statements**.

### Categories of Control Structures

1. **Sequential Structure** (Straight Line)
2. **Selection Structure** (Branching)
3. **Loop Structure** (Iteration or Repetition)

All program processes can be implemented with these control structures only.

---

## 1. Sequential Structure <span className="badge-2m">2 MARKS</span>

**Definition:**
- In this structure, the control is transferred in sequential order from one statement after another without checking any condition.
- The order is: `Action-1, Action-2, ..., Action-n;`
- It is the default program structure.
- It is executed line-by-line.

```mermaid
flowchart TD
    Entry(["Entry"]) --> A1["Action-1"]
    A1 --> A2["Action-2"]
    A2 --> Dots["..."]
    Dots --> An["Action-n"]
    An --> Exit(["Exit"])
```

---

## 2. Selection Structure (Branching Structure) <span className="badge-10m">10 MARKS</span>

Used to perform **decision making and then branch the program flow** based on the outcome of the decision making.

**Definition:**
- In this selection structure, **the condition** is checked first.
- If the boolean result of the condition is `true`:
  - **Then (`true`)** – one set of statements is executed first.
  - **Else (`false`)** – another set of statements is executed.
- In any case, the program control will resume with the statement following `End If`.
- It transfers control from one statement to another by checking the given condition.

### Types of Selection / Branching Statements

**I. Conditional Branching Statement**
1. `if` Statements
   - 1.1. Simple `if`
   - 1.2. `if-else`
   - 1.3. Nested `if-else`
   - 1.4. `else-if` Ladder
2. `switch` Statement
3. Conditional Operator Statement (`?:`)

**II. Unconditional Branching Statement**
1. `goto` statement
2. `break` statement
3. `continue` statement

```mermaid
flowchart TD
    Root(["Selection / Branching Statement"]) --> Cond["I. Conditional Branching"]
    Root --> Uncond["II. Unconditional Branching"]
    Cond --> C1["1. If Statements: Simple if, if-else, Nested-If, else-if Ladder"]
    Cond --> C2["2. Switch Statement"]
    Cond --> C3["3. Conditional Operator Statement (?:)"]
    Uncond --> U1["1. goto"]
    Uncond --> U2["2. break"]
    Uncond --> U3["3. continue"]
```

---

## I. Conditional Branching Structures

### 1. The Simple `if` Statement <span className="badge-2m">2 MARKS</span>

- The `if` statement evaluates the condition inside the parentheses `( )`.
- If the condition evaluates to `true`, the code inside the body of `if` is executed.
- If the condition evaluates to `false`, the code inside the body of `if` is skipped.

#### Syntax

```cpp
if (condition)
{
    // statement_1; // body of if statement
}
statement_n;
```

#### Example

```cpp
int n = 5;
if (n > 0)
{
    n = n + 1;
}
cout << n;
```

#### Flowchart

```mermaid
flowchart TD
    Cond{"if (condition)"} -->|true| S1["Statement_1;"]
    Cond -->|false| Merge((" "))
    S1 --> Merge
    Merge --> Sn["Statement_n;"]
```

---

### 2. The `if-else` Statement <span className="badge-5m">5 MARKS</span>

- The `if` statement evaluates the condition inside the parentheses `( )`.
- If the condition evaluates to **`true`**, the code inside the body of `if` is executed, and the `else` body is skipped (**TRUE BLOCK executed**).
- If the condition evaluates to **`false`**, the code inside the body of `else` is executed, and the `if` body is skipped (**FALSE BLOCK executed**).

#### Syntax

```cpp
if (condition)
{
    // body of if statement
}
else
{
    // body of else statement
}
```

#### Example

```cpp
int n = 5;
if (n > 0)
{
    n = n + 1;
}
else
{
    n = n - 1;
}
cout << n;
```

#### Flowchart

```mermaid
flowchart TD
    Cond{"if (condition)"} -->|true| T["TRUE Statement;"]
    Cond -->|false| F["FALSE Statement;"]
    T --> Merge((" "))
    F --> Merge
    Merge --> Sn["Statement_n;"]
```

---

### 3. The Nested `if-else` Statement <span className="badge-5m">5 MARKS</span>

- An `if` statement inside another `if` statement is known as a **nested `if` statement**.
- It consists of **multiple layers** of `if` statements.
- First, it evaluates the outer `if` condition.
- If the condition evaluates to `true`, the code inside the body of `if` (including the inner `if`) is executed.
- If the condition evaluates to `false`, the code inside the body of `else` is executed.

#### Syntax

```cpp
if (condition1) // outer if
{
    // statement
    if (condition2) // inner if
    {
        // statement
    }
}
else
{
    // body of else statement
}
```

#### Example

```cpp
int n = 5, i = 2;
if (n > 0)
{
    n = n + 1;
    if (i > 1)
    {
        i = i + 1;
    }
}
else
{
    n = n - 1;
}
cout << n;
```

#### Flowchart

```mermaid
flowchart TD
    Outer{"if (condition1)"} -->|true| Inner{"if (condition2)"}
    Outer -->|false| F["FALSE Statement;"]
    Inner -->|true| T["TRUE Statement;"]
    Inner -->|false| Merge((" "))
    T --> Merge
    F --> Merge
    Merge --> Sn["Statement_n;"]
```

---

### 4. The `else-if` Ladder Statement <span className="badge-5m">5 MARKS</span>

- It is executed from **top down**.
- First, it checks the initial `if` statement.
- If that condition is `true`, the statement associated with that `if` is executed and the rest of the `else-if` ladder is **skipped**.
- This process continues down the ladder.
- If none of the `if` conditions is `true`, then the final `else` statement will be executed.

#### Syntax

```cpp
if (condition1)
{
    // statement_1;
}
else if (condition2)
{
    // statement_2;
}
else if (condition3)
{
    // statement_3;
}
...
else
{
    // body of else statement
}
```

#### Example

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    int n = 25;
    if (n == 10)
        cout << "n is 10";
    else if (n == 15)
        cout << "n is 15";
    else if (n == 20)
        cout << "n is 20";
    else if (n == 25)
        cout << "n is 25";
    else
        cout << "n is more than 25";
    cout << "\nn is " << n;
    getch();
}
```

:::tip[Modern C++ Note]
For standard C++ compilers, use `#include <iostream>` and `using namespace std;`, change `void main()` to `int main()` returning `0`, and remove `clrscr()` and `getch()`.
:::

#### Flowchart

```mermaid
flowchart TD
    C1{"if (condition-1)"} -->|"True / yes"| S1["Statement-1;"]
    C1 -->|"False / no"| C2{"if (condition-2)"}
    C2 -->|"True / yes"| S2["Statement-2;"]
    C2 -->|"False / no"| C3{"if (condition-3)"}
    C3 -->|"True / yes"| S3["Statement-3;"]
    C3 -->|"False / no"| Else["Else-Statement;"]
    S1 --> Merge((" "))
    S2 --> Merge
    S3 --> Merge
    Else --> Merge
    Merge --> Next["Next-Statement-1;"]
```

---

### 5. The `switch` Statement <span className="badge-10m">10 MARKS</span>

- The `switch` statement allows us to execute a block of code among many alternatives.
- It is a substitution for an `else-if` ladder or multiple `if-else` statements.
- It is a **multi-way (multiple) branch statement**.
- A `switch` statement allows a variable to be tested for equality against a list of values known as **`case`**.
- Each value is called a `case`.
- Each `case` ends with **`break`**.

#### Syntax

```cpp
switch (expression)
{
    case <value_1>:
        // code block_1;
        break;
    case <value_2>:
        // code block_2;
        break;
    ...
    default:
        // code
}
```

#### Example

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    int num1 = 10, num2 = 5, result, choice;
    cout << "\n enter the choice:";
    cin >> choice;
    switch (choice)
    {
        case 1:
            result = num1 + num2;
            cout << "\n addition result:" << result;
            break;
        case 2:
            result = num1 - num2;
            cout << "\n subtraction result:" << result;
            break;
        case 3:
            result = num1 * num2;
            cout << "\n multiplication result:" << result;
            break;
        case 4:
            result = num1 / num2;
            cout << "\n division result:" << result;
            break;
        default:
            cout << "\n wrong choice, specify b/t (1-4)";
    }
    getch();
}
```

:::tip[Modern C++ Note]
For standard C++ compilers, replace `<iostream.h>` and `<conio.h>` with `#include <iostream>` and `using namespace std;`, change `void main()` to `int main()` returning `0`, and remove `clrscr()` and `getch()`.
:::

#### Flowchart

```mermaid
flowchart TD
    Sw{"switch (expression)"} -->|"Case-1"| B1["Code block-1;"]
    Sw -->|"Case-2"| B2["Code block-2;"]
    Sw -->|"default"| Def["Default-code;"]
    B1 --> Exit(["End switch"])
    B2 --> Exit
    Def --> Exit
```

---

## II. Unconditional Branching Structures

### 1. `goto` Statement <span className="badge-2m">2 MARKS</span>

- This statement is used to transfer the control of the program to some other part of the program without checking any condition.
- **Reasons to avoid `goto`:**
  - Makes the program logic twisted.
  - It is considered a harmful construct in programming.
- It is of two types:

#### 1. Forward `goto`

```cpp
goto label;
...
label:
...
```

#### 2. Backward `goto`

```cpp
label:
...
goto label;
...
```

### 2. `break` Statement <span className="badge-2m">2 MARKS</span>

- This statement is used inside `if` / `for` / `while` / `do-while` to immediately terminate the loop statement.
- It is also used to terminate a `case` in a `switch` statement.
- It is the best alternative to a forward-`goto` statement.

#### Example: `break` in a `for` loop

```cpp
for (initialization; condition; increment)
{
    // code
    if (condition_to_break)
    {
        break; // exits the loop immediately
    }
    // code
}
Next_statement;
```

### 3. `continue` Statement <span className="badge-2m">2 MARKS</span>

- This statement is used inside loops.
- It is used to transfer control directly to the beginning (next iteration) of the loop.
- It is also the best alternative to a backward-`goto` statement.

#### Example: `continue` in a `for` loop

```cpp
for (initialization; condition; increment)
{
    // code
    if (condition_to_continue)
    {
        continue; // jumps back to the loop header for the next iteration
    }
    // code
}
Next_statement;
```

---

## 3. Looping Structure (Iterative Structure) <span className="badge-10m">10 MARKS</span>

It allows executing a set of code a number of times **repeatedly** if the given condition is satisfied.

### Types of Looping Structure

1. `while` loop
2. `do-while` loop
3. `for` loop

### Categories of Loop <span className="badge-2m">2 MARKS</span>

1. **Entry-controlled loop:** Here, the condition is checked before entering the loop. `while` and `for` loops are entry-controlled loops.
2. **Exit-controlled loop:** Here, the body of the loop is executed once and then the condition is checked. `do-while` loop is an exit-controlled loop.

```mermaid
flowchart TD
    Loop(["Loop Structure"]) --> EntryCtrl["Entry-controlled"]
    Loop --> ExitCtrl["Exit-controlled"]
    EntryCtrl --> W["1. while"]
    EntryCtrl --> F["2. for"]
    ExitCtrl --> DW["1. do-while"]
```

---

### 1. `while` Loop Statement (Entry-Controlled Loop) <span className="badge-5m">5 MARKS</span>

It evaluates the condition first:
- If the condition is `true`, then the code inside the `while` loop is executed.
- This process continues until the condition is `false`.
- If the condition becomes `false`, then the loop terminates.

#### Syntax

```cpp
while (condition)
{
    // body of loop
}
statement_n;
```

#### Example

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    int i = 1;
    while (i <= 5)
    {
        cout << "i value" << i << "\n";
        i = i + 1;
    }
    getch();
}
```

:::tip[Modern C++ Note]
For standard C++ compilers, replace `<iostream.h>` and `<conio.h>` with `#include <iostream>` and `using namespace std;`, use `int main()` returning `0`, and remove `clrscr()` and `getch()`.
:::

#### Flowchart

```mermaid
flowchart TD
    Entry(["entry"]) --> Cond{"while (condition)"}
    Cond -->|true| Body["body of loop statements;"]
    Body --> Cond
    Cond -->|false| Exit(["exit"])
```

---

### 2. `do-while` Loop Statement (Exit-Controlled Loop) <span className="badge-5m">5 MARKS</span>

The body of the loop is executed **once before the condition is checked**. Then it evaluates the condition:
- If the condition is `true`, then the code inside the `do-while` loop is executed again.
- This process continues until the condition is `false`.
- If the condition becomes `false`, then the loop terminates.

#### Syntax

```cpp
do
{
    // body of loop
} while (condition);
statement_n;
```

#### Example

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    int i = 1;
    do
    {
        cout << "i value" << i << "\n";
        i = i + 1;
    } while (i <= 5);
    getch();
}
```

:::tip[Modern C++ Note]
For standard C++ compilers, replace `<iostream.h>` and `<conio.h>` with `#include <iostream>` and `using namespace std;`, use `int main()` returning `0`, and remove `clrscr()` and `getch()`.
:::

#### Flowchart

```mermaid
flowchart TD
    Entry(["entry"]) --> Body["body of loop statements;"]
    Body --> Cond{"while (condition)"}
    Cond -->|true| Body
    Cond -->|false| Exit(["exit"])
```

---

### 3. `for` Loop Statement (Entry-Controlled Loop) <span className="badge-5m">5 MARKS</span>

- It allows executing code a specified number of times.
- It has **three parts**:
  1. `INITIALIZATION`
  2. `TEST CONDITION`
  3. `INCREMENT/DECREMENT EXPRESSION`

#### Syntax

```cpp
for (initialization; test_condition; increment_or_decrement)
{
    // body of loop
}
statement_n;
```

#### Example

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    int i;
    for (i = 1; i <= 5; i++)
    {
        cout << "i value" << i << "\n";
    }
    getch();
}
```

:::tip[Modern C++ Note]
In standard C++, you can declare the loop variable directly inside the `for` header (`for (int i = 1; i <= 5; i++)`) with `#include <iostream>`, `using namespace std;`, and `int main()`.
:::

#### Flowchart

```mermaid
flowchart TD
    Entry(["entry"]) --> Init["Initialization"]
    Init --> Cond{"(condition checking)"}
    Cond -->|true| Body["Code of for loop"]
    Body --> Inc["Increment / decrement"]
    Inc --> Cond
    Cond -->|false| Exit(["exit"])
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **3 Categories of Control Structures:** **Sequential** (default line-by-line execution), **Selection/Branching** (conditional & unconditional jumps), and **Looping/Iteration** (repeated execution).
- **Conditional Branching:** Simple `if`, `if-else`, nested `if-else`, `else-if` ladder (top-down matching), and `switch` (multi-way equality branch ending cases with `break` and fallback `default:`).
- **Unconditional Branching:** `goto` (forward/backward jump, generally avoided), `break` (exits loop or `switch` immediately), and `continue` (skips remaining loop body to start the next iteration).
- **Entry-Controlled vs. Exit-Controlled Loops:** `while` and `for` check the condition *before* running the body (0 or more times); `do-while` runs the body *at least once* before checking `while (condition);`.

</details>
