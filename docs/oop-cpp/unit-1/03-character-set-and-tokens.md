---
sidebar_position: 4
title: "C++ Character Set and Tokens"
description: "C++ character set and the 5 types of C++ tokens: Keywords, Identifiers, Constants, Strings, and Operators (including newly added C++ operators)."
---

# C++ Character Set and Tokens

## 1. C++ Character Set <span className="badge-2m">2 MARKS</span>

- Character set is the set of all valid characters used in programming.
- The character can be a valid letter, number, or symbol.
- These characters are used to form words in programming and can be any variable, token, command, or expression.
- **Characters are:**
  - **Letters:** `A-Z` or `a-z`
  - **Digits:** `0-9`
  - **Special symbols:** `+`, `-`, `*`, `/`, `!`, `@`, `$`, `(`, `)`, ...
  - **White spaces**
  - **Horizontal tab, vertical tab**

---

## 2. C++ Tokens <span className="badge-10m">10 MARKS</span>

- The smallest individual units or elements in a program are known as **Tokens**.
- In C++ we have totally **5 Tokens**.

```mermaid
flowchart LR
    T["TOKENS"] --> T1["1. KEYWORDS"]
    T --> T2["2. IDENTIFIERS"]
    T --> T3["3. CONSTANTS"]
    T --> T4["4. STRINGS"]
    T --> T5["5. OPERATORS"]
```

### 2.1. Keywords <span className="badge-2m">2 MARKS</span>

- Reserved words.
- Each keyword has a pre-defined (fixed) meaning.
- They cannot be used as names for program elements or variables.
- They cannot be changed by the user.
- Must be used in **lower case**.
- **Eg:** `int`, `float`, `char`, `class`.

### 2.2. Identifiers <span className="badge-2m">2 MARKS</span>

- Refers to the names of:
  - Variables
  - Functions
  - Arrays
  - Classes, etc. created by the programmer.
- **Rules:**
  1. Must start with only alphabetic characters or underscores (`_`).
  2. The name cannot start with a digit.
  3. **Case-sensitive:** Uppercase and lowercase letters are distinct.
  4. A declared keyword cannot be used.

```cpp
int a; // here 'a' is a variable (identifier)
```

### 2.3. Constants <span className="badge-5m">5 MARKS</span>

- Refers to fixed values.
- Do not change during the execution of the program.

```cpp
const int a = 5; // 'a' is a constant with fixed value 5
```

```mermaid
flowchart TD
    CT["CONSTANT TYPES"] --> NC["Numeric Constants"]
    CT --> SC["Character & String Constants"]
    NC --> IC["Integer Constants (Ex: -1, 987)"]
    NC --> FC["Floating-point Constants (Ex: -12.55, 0.987)"]
    SC --> CC["Character Constants (Ex: 'a', '7')"]
    SC --> StrC["String Constants (Ex: #quot;welcome#quot;, #quot;123#quot;)"]
```

### 2.4. Strings <span className="badge-2m">2 MARKS</span>

- A sequence of characters enclosed within double quotes (`"..."`).
- It ends with the null character (`'\0'`).
- The null character indicates the end of the string.

**Examples:**

1. Fixed-size character array:

```cpp
char name[20] = "welcome";
```

It means **20 bytes** of memory space is allocated for holding the string value (`sizeof(name) = 20`).

2. Unsized character array:

```cpp
char name[] = "welcome";
```

It allocates memory space as per the requirement—7 characters plus `'\0'` (`sizeof(name) = 8`).

### 2.5. Operators <span className="badge-10m">10 MARKS</span>

- An operator is a symbol used to perform various arithmetical and logical operations on operands (variables).
- Operators are classified into **3 categories**:
  1. **Unary:** based on 1 operand.
  2. **Binary:** based on 2 operands.
  3. **Ternary:** based on 3 operands.

#### Explanation of Common Operators

1. **Arithmetic operators:** Used to perform arithmetic operations on two operands (`+`, `-`, `*`, `/`, `%`).
2. **Relational operators:** Used to compare two operands (`<`, `>`, `<=`, `>=`, `==`, `!=`).
3. **Logical operators:** Used to perform logical operations between operands like `&&`, `||`, `!`.
4. **Assignment operator:** Used to assign a value or expression to a variable (`=`).
5. **Increment / decrement operators:** Increase or decrease the value of 1 operand (`++`, `--`).
6. **Conditional operator:** `Condition ? X : Y` — If the condition is true then perform `X`, otherwise perform `Y`.
7. **Bit-wise operators:** Used to perform bit-by-bit operations (`&`, `|`, `^`, `<<`, `>>`, `~`).
8. **Special operators:** Perform special operations like `sizeof`, `.`, `*`.

```mermaid
flowchart TD
    Root["CLASSIFICATION OF OPERATORS - C/C++ (common)"] --> U["UNARY - ONE"]
    Root --> B["BINARY - TWO"]
    Root --> T["TERNARY - THREE"]
    U --> U1["1. INCREMENT (++) Ex: a++ / 2. DECREMENT (--) Ex: a-- / 3. SPECIAL: sizeof(a)"]
    B --> B1["1. ARITHMETIC (+, -, *, /, %) Ex: a % b / 2. RELATIONAL (<, >, <=, >=, ==, !=) Ex: a < b / 3. LOGICAL (||, &&, !) Ex: a && b / 4. ASSIGNMENT (=) Ex: a = b / 5. BIT-WISE (&, |, ^, <<, >>, ~) Ex: a & b"]
    T --> T1["1. CONDITIONAL Ex: (a > b) ? a : b;"]
```

---

## 3. Newly Added Operators in C++ <span className="badge-10m">10 MARKS</span>

There are **8 newly added operators** in C++.

```mermaid
flowchart LR
    NA["NEWLY ADDED OPERATORS IN C++"] --> O1["1. << Insertion operator"]
    NA --> O2["2. >> Extraction operator"]
    NA --> O3["3. :: Scope resolution operator"]
    NA --> O4["4. ::* Pointer-to-member declarator"]
    NA --> O5["5. ->* Pointer-to-member operator"]
    NA --> O6["6. .* Pointer-to-member operator"]
    NA --> O7["7. new Dynamic memory allocation operator"]
    NA --> O8["8. delete Memory release operator"]
```

1. **`<<` Insertion (put to) operator:**
   It sends the value to the output device. `cout <<` is used to display a message or value of a variable to the console device.
   ```cpp
   cout << "hello";
   ```

2. **`>>` Extraction (get from) operator:**
   It receives the value from the input device (keyboard). `cin >>` is used to take (extract) a value from the keyboard.
   ```cpp
   cin >> a;
   ```

3. **`::` Scope resolution operator (SRO):**
   It is used as the class scope operator to qualify class names or class member names.
   ```cpp
   class_name::class_member;
   ```

4. **`::*` Pointer-to-member declarator:**
   Used to declare a pointer to a member function. To access a class member function using a pointer, one must declare a pointer to that function.
   ```cpp
   Return_Type (Class_Name::*pointer_name)(Argument_List) = &Class_Name::fun_name;
   ```

5. **`->*` Pointer-to-member operator:**
   Used to access a member function through a pointer when the class object is a pointer.
   ```cpp
   (Pointer_Object_Name->*Pointer_Fun_Name)(Argument_List);
   ```

6. **`.*` Pointer-to-member operator:**
   Used to access a member function through a pointer when the class object is not a pointer.
   ```cpp
   (Object_Name.*Pointer_Fun_Name)(Argument_List);
   ```

7. **`new` (Dynamic memory allocation operator):**
   `new` is used to allocate/declare memory for a variable, object, or array at run time.
   ```cpp
   Add *a = new Add();
   ```

8. **`delete` (Memory release operator):**
   `delete` is used to deallocate/free the memory allocated dynamically.
   ```cpp
   delete a;
   ```

### Sample Program Showing C++ Operators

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
For standard C++ compilers, replace `<iostream.h>` and `<conio.h>` with `#include <iostream>` and `using namespace std;`, change `void main()` to `int main()` (returning `0`), and omit `clrscr()` and `getch()`.
:::

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Character Set & Tokens:** Valid C++ characters (`A-Z`, `a-z`, `0-9`, symbols, whitespace) combine into **5 Tokens**: Keywords, Identifiers, Constants, Strings, and Operators.
- **Keywords vs. Identifiers:** Keywords are lowercase reserved words (`int`, `class`); Identifiers are programmer-defined names that start with a letter or `_`, are case-sensitive, and cannot be keywords.
- **Constants & Strings:** Constants hold fixed values (`-1`, `0.987`, `'a'`, `"123"`); strings end with `'\0'`, so `char name[] = "welcome";` occupies **8 bytes** while `char name[20] = "welcome";` occupies **20 bytes**.
- **Common Operators:** Classified by operand count into **Unary** (`++`, `--`, `sizeof`), **Binary** (Arithmetic, Relational, Logical, Assignment, Bitwise), and **Ternary** (`? :`).
- **8 Newly Added C++ Operators:** `<<`, `>>`, `::`, `::*`, `->*`, `.*`, `new`, and `delete`.

</details>
