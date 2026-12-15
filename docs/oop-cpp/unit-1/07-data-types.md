---
sidebar_position: 7
title: "Data Types in C++"
description: "Complete guide to C++ data types: Built-In (int, char, float, double, bool, void), User-Defined (struct, union, class, enum, typedef), and Derived (array, function, pointer, reference)."
---

# Data Types in C++ <span className="badge-10m">10 MARKS</span>

## 1. Definition <span className="badge-2m">2 MARKS</span>

- Data types are used to define the type of data which a variable can hold.

## 2. Types

In C++, there are **3 types** of data types available:

1. **BASIC DATA TYPES** (Built-In)
2. **USER-DEFINED DATA TYPES**
3. **DERIVED DATA TYPES**

```mermaid
flowchart TD
    Root["Data Types in C++"] --> B["1. Basic / Built-In / Fundamental"]
    Root --> U["2. User-Defined"]
    Root --> D["3. Derived"]
    B --> B1["Integer: int / Character: char / Float: float / Double: double / Boolean: bool / Void: void"]
    U --> U1["Structure: struct / Union: union / Class: class / Enumeration: enum / Type def: typedef"]
    D --> D1["Array / Function / Pointer / Reference"]
```

---

## 1. Built-In Data Types <span className="badge-5m">5 MARKS</span>

**Definition:** These data types are directly used by the user to declare variables. They are also known as **BASIC / PRIMARY / PRIMITIVE / FUNDAMENTAL** data types.

### Categories of Built-In Data Types

1. **Integer (`int`):** Used to store whole numbers, without decimals.
2. **Character (`char`):** Used to store a single character, letter, number, or ASCII (American Standard Code for Information Interchange) values.
3. **Float (`float`):** Used to store fractional numbers containing one or more decimals. Sufficient for storing 7 decimal digits.
4. **Double (`double`):** Used to store fractional numbers containing one or more decimals. Sufficient for storing 15 decimal digits.
5. **Boolean (`bool`):** Used to store `true` or `false` values.

**General Form / Syntax:**

```cpp
<data_type> <variable_name>;
```

### Size, Range, and Examples

| Data Type | Size (Bytes) | Range | Example |
| :--- | :---: | :--- | :--- |
| `char` | 1 | `-128` to `127` | `char name = 'A';` |
| `bool` | 1 | `true` (`1`) or `false` (`0`) | `bool myvalue = true;` |
| `int` | 4 | `-2,147,483,648` to `2,147,483,647` | `int num = 10;` |
| `float` | 4 | `3.4E-38` to `3.4E+38` | `float num1 = 5.99;` |
| `double` | 8 | `1.7E-308` to `1.7E+308` | `double num2 = 9.98;` |

:::note[16-bit Turbo C++ Note]
On legacy 16-bit Turbo C++ compilers (often referenced in university exams), `int` occupies **2 bytes** with a range of `-32,768` to `32,767`. On modern 32-bit/64-bit compilers, `int` is **4 bytes** (`-2,147,483,648` to `2,147,483,647`).
:::

### 6. Void (`void`) <span className="badge-2m">2 MARKS</span>

`void` means without anything.
- It is mainly used to define the lack of return value to indicate that nothing is being returned.
- It is mainly used in the definition and prototyping of functions to indicate that nothing is being passed in and nothing is being returned.
- It is not used to declare member data.
- It is similar to a "nothing" data type.
- It is used for functions that do not provide a result value to their caller.

**General Form / Syntax:**

```cpp
void function1(void); // or void function1();
```

It means `function1` returns no value with no arguments.

---

## 2. User-Defined Data Types <span className="badge-10m">10 MARKS</span>

These data types are used to hold user-defined values and structures.

### 1. Structure (`struct`) <span className="badge-5m">5 MARKS</span>

- Represents a collection of data items of different types under a single name.
- In storage, it uses **different memory locations** for each member.
- The members of a structure variable are accessed using a **dot (`.`) operator**.
- Structure has **public** visibility by default.
- Structure supports pointers to functions (and member functions in C++).

**Syntax:**

```cpp
struct <structure_name>
{
    data_type member1;
    data_type member2;
    ...
};
```

**Example:**

```cpp
struct book_bank
{
    char title[20];
    char author[15];
    int pages;
    float price;
} s1;
```

Here, the structure is `book_bank`, which has 4 different fields. To access a member of `book_bank`, `s1.title` is used.

```mermaid
flowchart LR
    S["struct book_bank (Different Memory Locations)"] --> T["title[20]"]
    S --> A["author[15]"]
    S --> P["pages"]
    S --> Pr["price"]
```

### 2. Union (`union`) <span className="badge-5m">5 MARKS</span>

- Similar to a structure.
- Contains members of different data types.
- **Shares the same memory location.**
- At a given time, a union can contain only **one** object from its list of members.
- Uses only enough memory to store the **largest** member.
- In storage, it uses the same location so it can handle one member at a time.
- Unions are useful for conserving memory when you have lots of objects and/or limited memory.

**Syntax:**

```cpp
union <union_name>
{
    data_type member1;
    data_type member2;
    ...
};
```

**Example:**

```cpp
union item
{
    int m;
    char c;
    float x;
} code;
```

Here, the union is `item` and variable is `code`. To access a member of union `item`, `code.m` is used.

```mermaid
flowchart LR
    subgraph Shared["Shared Memory Location (1001 - 1004)"]
        M["int m"]
        C["char c"]
        X["float x"]
    end
```

### 3. Class (`class`) <span className="badge-5m">5 MARKS</span>

- A class is a way to bind member data and its associated member functions together.
- Class names conventionally begin with a capital letter.
- By default, members of a `class` are **private**.
- Members of a `struct` or `union` are **public** by default.
- It has 2 parts:
  1. Class declaration.
  2. Class function definition.

**Syntax & Example:**

```cpp
class Add
{
private:
    int a, b, c;
    void getdata()
    {
        cout << "enter the data";
        cin >> a >> b;
    }
public:
    int d;
    void cal();
};
```

```mermaid
flowchart TD
    Cls["class class_name"] --> Priv["private: No external entry (data, function)"]
    Cls --> Pub["public: Entry allowed (data, function)"]
```

### 4. Enumeration (`enum`) <span className="badge-5m">5 MARKS</span>

- Mainly used to assign names to integral constants.
- The names make a program easy to read and maintain.
- Used when all possible values are known at compile time (such as elements, members, choices, and modes).

**Syntax:**

```cpp
enum <enum_name> { value1, value2, ... value_n };
```

**Example (Turbo C++):**

```cpp
#include <iostream.h>
#include <conio.h>

enum week { Mon, Tue, Wed, Thurs, Fri, Sat, Sun };

void main()
{
    clrscr();
    enum week day;
    day = Wed;
    cout << day; // Output: 2 (0, 1, 2, 3, 4, 5, 6)
    getch();
}
```

:::tip[Modern C++ Note]
In standard C++, replace `<iostream.h>` and `<conio.h>` with `#include <iostream>` and `using namespace std;`, use `int main()` returning `0`, and remove `clrscr()` / `getch()`.
:::

### 5. Type Definition (`typedef`) <span className="badge-2m">2 MARKS</span>

- Allows the programmer to create new names (aliases) for existing data types such as `int` or more commonly used types in C++.
- Used to provide more clarity to the code.
- Used to make the code easier to modify.

**Syntax:**

```cpp
typedef <data_type> <typedef_name>;
<typedef_name> variable1, variable2;
```

**Example (Turbo C++):**

```cpp
#include <iostream.h>
#include <conio.h>

void main()
{
    clrscr();
    typedef int unit1;
    unit1 i = 5, j = 8;
    cout << "i=" << i << "\n";
    cout << "j=" << j << "\n";
    getch();
}
```

**Output:**
```text
i=5
j=8
```

:::tip[Modern C++ Note]
With modern compilers, use `#include <iostream>`, `using namespace std;`, and `int main() { ... return 0; }`.
:::

---

## 3. Derived Data Types <span className="badge-10m">10 MARKS</span>

### 1. Array <span className="badge-5m">5 MARKS</span>

- An array is a group of related data items that share a common name.
- It is a collection of elements of the same data type.

**Syntax:**

```cpp
<data_type> <array_name>[<array_size>];
```

**Example:**

```cpp
int x[6];
```

To access array elements, use the index value: `<array_name>[<index>]`.
The first element starts at index `0` (`x[0]`), and the last element is at index `n - 1` (`x[5]`).

```cpp
int x[6] = {21, 22, 32, 45, 67, 78};
```

It means the array contains 6 elements at indices `0` to `5`.

### 2. Functions <span className="badge-5m">5 MARKS</span>

- **Definition:** A function is a block of code or program segment that is defined to perform a specific task.
- Used to save the programmer from writing the "same lines of code" again and again.
- All repeated statements are grouped inside a single function.
- It can be called anywhere in the program when required.
- The function `main()` is the default starting function of every C++ program.

**Syntax & Example:**

```cpp
<return_type> <function_name>(<argument_list>)
{
    // function body
}
```

```cpp
int mul(int x, int y)
{
    int p;
    p = x * y;
    return p;
}
```

### 3. Pointers <span className="badge-5m">5 MARKS</span>

- A pointer is a variable that contains an **address**—the location of another variable in memory.

**Syntax:**

```cpp
<data_type> *<variable_name>;
```

**Example:**

```cpp
int q = 100, p, *ptr;
ptr = &q;
p = *ptr;
```

```mermaid
flowchart LR
    Q["Variable q: value = 100, address = 2008"] --> Ptr["Pointer ptr: value = 2008, address = 2013"]
    Ptr --> P["Variable p = *ptr -> 100"]
```

**Key Uses of Pointers:**
- Pointers are symbolic representations of memory addresses.
- Memory can be allocated or de-allocated at run-time, making the program more efficient.
- Used in call-by-reference.
- Used to create and manipulate dynamic data structures.

### 4. Reference <span className="badge-5m">5 MARKS</span>

- Used as an **"alias"** data type for a specified variable.
- Declared as a reference by placing `&` in the declaration.
- Used as an alternate name for an existing variable.
- A variable and its reference can be used interchangeably in a program.
- A variable and its reference represent the **same memory location**.
- Changes made to the variable are reflected in the reference as well (and vice versa).

**Syntax & Example:**

```cpp
int a = 5;
int &ra = a; // 'ra' is a reference (alias) to 'a'
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **3 Categories:** C++ data types are **Built-In** (`int`, `char`, `float`, `double`, `bool`, `void`), **User-Defined** (`struct`, `union`, `class`, `enum`, `typedef`), and **Derived** (Array, Function, Pointer, Reference).
- **`struct` vs. `union` vs. `class`:** `struct` stores members in separate locations (default `public`); `union` shares one memory location sized to its largest member (default `public`); `class` binds data and functions together (default `private`).
- **`enum` & `typedef`:** `enum` assigns names to integral constants starting at `0`; `typedef` creates readable aliases for existing types.
- **Derived Types:** **Arrays** store same-type elements indexed `0` to `n-1`; **Functions** encapsulate reusable tasks; **Pointers** (`*ptr = &q` at declaration / `ptr = &q` in assignment) hold memory addresses; **References** (`int &ra = a;`) act as aliases sharing the same memory address.

</details>
