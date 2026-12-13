---
sidebar_position: 2
title: "Basic OOPs Concepts in C++"
description: "The 8 core Object-Oriented Programming concepts in C++: Classes, Objects, Data Abstraction, Encapsulation, Inheritance, Polymorphism, Dynamic Binding, and Message Passing."
---

# Basic OOPs Concepts in C++ <span className="badge-10m">10 MARKS</span>

- Object-oriented programming is about creating objects that contain both data and functions.
- In C++, totally **8 basic concepts** are added to support OOPs concepts.

```mermaid
flowchart TD
    OOP["8 Basic OOPs Concepts in C++"] --> C1["1. Classes"]
    OOP --> C2["2. Objects"]
    OOP --> C3["3. Data Abstraction"]
    OOP --> C4["4. Encapsulation"]
    OOP --> C5["5. Inheritance"]
    OOP --> C6["6. Polymorphism"]
    OOP --> C7["7. Dynamic Binding"]
    OOP --> C8["8. Message Passing"]
```

---

## 1. Classes <span className="badge-2m">2 MARKS</span>

- **a.** Class is a way to bind the data with its associated functions together.
- **b.** Class is a collection of objects of similar type.
  - **Eg:** `Fruits`

## 2. Objects <span className="badge-2m">2 MARKS</span>

- **a.** Object is a class variable.
- **b.** Object is an instance (illustration-sample model) of a class.
- **c.** It is a basic runtime entity.
  - **Eg:** `Apple`, `Orange`

## 3. Data Abstraction <span className="badge-2m">2 MARKS</span>

- **a.** Act of representing the essential features without including the background details.
- **b.** This avoids code duplication and increases code reusability.
  - **Eg:** Class declaration

```cpp
class Student
{
private:
    int Roll_no;
    char Name[20];
    int Marks;
};
```

## 4. Data Encapsulation <span className="badge-2m">2 MARKS</span>

- **a.** The name comes from the capsule.
- **b.** The wrapping up—that is, covering up of data and function into a single unit.
- **c.** Hides the code and data into a single unit to protect data from the outside world.
- **d.** Encapsulation binds together the data and the functions that manipulate those data.

```mermaid
flowchart TB
    subgraph CD["Class Declaration"]
        subgraph M["Methods (Functions)"]
            DV["Data - Variables"]
        end
    end
```

## 5. Inheritance <span className="badge-5m">5 MARKS</span>

- **a.** Inherits means **"derives"**.
- **b.** The process by which the objects of one class acquire—that is, get the ownership of—the properties of objects of another class.
- **c.** **Base class / Parent Class / Super class:** The class whose properties are inherited by sub class.
- **d.** **Derived class / Child Class / Sub class:** The class which inherits the properties from another class.
- **e. Usage:**
  - It provides code reusability.
  - Sharing common code.
  - Avoid code duplication.

```mermaid
flowchart TD
    Base["Base Class (B) / Parent Class / Super Class"] --> Derived["Derived Class (D) / Child Class / Sub Class"]
```

## 6. Polymorphism <span className="badge-5m">5 MARKS</span>

- **a.** It is a Greek term.
- **b.** `'poly'` means **many**.
- **c.** `'morph'` means **form**.
- **d.** It means the ability to take more than one form.
- **e.** When one task is performed by different ways.
- **f. Eg:**
  - Function overloading (compile-time)
  - Function overriding (run-time)

```mermaid
flowchart TD
    Poly["POLYMORPHISM: POLY + MORPH (MANY + FORM)"] --> CT["COMPILE-TIME POLYMORPHISM (STATIC BINDING / EARLY BINDING)"]
    Poly --> RT["RUN-TIME POLYMORPHISM (DYNAMIC BINDING / LATE BINDING)"]
    CT --> OO["OPERATOR OVERLOADING"]
    CT --> FO["FUNCTION OVERLOADING"]
    RT --> MO["METHOD OVERRIDING"]
```

## 7. Dynamic Binding <span className="badge-2m">2 MARKS</span>

- **a.** Binding means the linking of a procedure call to the code to be executed in response to the call.
- **b.** It is the process of connecting the method call to the specific method at run-time.
- **c.** Dynamic binding is called as **late binding**.
- **d.** It is achieved by method overriding.
- **e. Usage:** A single function can handle different types of objects at run-time.
- **f. Eg:**

```cpp
add a;
a.get(4, 5);
```

## 8. Message Passing <span className="badge-2m">2 MARKS</span>

- It contains a set of objects that communicate with each other.
- It means sending and receiving of information by objects, same as people exchange information with each other.

**Usage:** Build the system as a simulation in real life.

**Steps:**
1. Class creation.
2. Object creation.
3. Establish communication among objects.

**Example:**

```cpp
employee.salary(name);
```

```mermaid
flowchart LR
    Call["employee.salary(name);"] --> Obj["employee -> object name"]
    Call --> Msg["salary -> message"]
    Call --> Info["name -> information"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Class & Object:** A class binds data and functions together (e.g., `Fruits`); an object is a runtime instance/variable of a class (e.g., `Apple`, `Orange`).
- **Abstraction vs. Encapsulation:** Abstraction represents essential features without background details; Encapsulation wraps data and functions into a single unit to protect data.
- **Inheritance:** Derived (sub) class acquires properties from a Base (super) class, providing code reusability and avoiding duplication.
- **Polymorphism & Dynamic Binding:** *Poly* (many) + *morph* (form); compile-time polymorphism uses operator/function overloading (early binding), while run-time polymorphism uses method overriding (late/dynamic binding).
- **Message Passing:** Objects communicate in three steps—class creation, object creation, and passing information (e.g., `employee.salary(name);`).

</details>
