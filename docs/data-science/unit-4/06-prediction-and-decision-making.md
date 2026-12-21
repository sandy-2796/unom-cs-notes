---
sidebar_position: 6
title: "Prediction and Decision Making"
description: "Prediction definition, optimization formula, 3 processing steps (train/test split), real-world examples, Decision Making 5 steps, applications, and Polynomial Regression Temperature-Pressure example."
---

# Topic 7: Prediction & Decision Making <span className="badge-10m">10 MARKS</span>

## I. Prediction <span className="badge-10m">10 MARKS</span>

### 1) Definition <span className="badge-2m">2 MARKS</span>

It is used to **analyze historical data to predict future events** using algorithms like:
1. **Regression**
2. **Classification**

### 2) Concept

- **i)** By using prediction, various decisions can be made.
- **ii) Formula used:**

$$\text{Prediction} + \text{Data Analysis} + \text{Technique} = \text{Optimized Decision}$$

- **iii) The various decisions are:**
  - Optimized business
  - Strategies
  - Operations
  - Risk management

### Processing Steps

```mermaid
flowchart TD
    S1["Step 1: Train model (70% or 80% historical data -> Known outcome)"] --> S2["Step 2: Learn relationship between input and output"]
    S2 --> S3["Step 3: Make prediction on new data (30% or 20% test data -> Unknown outcome)"]
```

- **Step 1: Train** a model using a dataset (old or historical):
  - **Input:** `data` in dataset as **`70%`** or **`80%`**
  - **Output:** **Known** outcome of `70%` or `80%` data
- **Step 2:** Use the above training model to **learn** the relationship between **input and output**.
- **Step 3:** Using the above learned data, **make** a prediction on **new data**:
  - **Input:** Dataset — new (`30%` for test or `20%` for test)
  - **Output:** **Unknown** outcome of `30%` or `20%` of dataset

### Examples

- **i)** Predicting **sales**
- **ii)** Predicting **pressure** using **temperature**
- **iii)** Predicting **fraud** in **credit card usage**
- **iv)** Analyzing **customers** in **e-commerce**
- **v)** Predicting **equipment failure** in **engineering**

### Worked Table: Predicting Pressure Using Temperature

| Temperature | Pressure |
| :---: | :---: |
| `0` | `0.0002` |
| `20` | `0.0012` |
| `40` | `0.0034` |
| `60` | `0.0056` |
| `80` | `0.0078` |
| `100` | `0.0025` |

By using the above table in **Polynomial Regression**, we can predict the pressure for the temperature **`110`** as **`0.0432`** *(handwritten reads `110` / `0.0432`)*.

---

## II. Decision Making <span className="badge-10m">10 MARKS</span>

### Definition

It is used to:
1. **find** the **"insights"**
2. from the insights — **analyze the data**
3. then, using the data — **make course of action** for **Decision**.

### Processing Steps

```mermaid
flowchart TD
    D1["Step 1: Identify the problem"] --> D2["Step 2: Collect the data"]
    D2 --> D3["Step 3: Analyze the data"]
    D3 --> D4["Step 4: Interpret the result"]
    D4 --> D5["Step 5: Make the decision"]
```

- **Step 1:** Identify the problem
- **Step 2:** Collect the data
- **Step 3:** Analyze the data
- **Step 4:** Interpret the result
- **Step 5:** Make the decision

### Applications Used for Decision Making

1. **Marketing**
2. **Risk management**
3. **Strategic planning**
4. **Better prediction**
5. **Streamlined operations**

### Example: Finding the Temperature and Pressure Analysis

| Temperature | Pressure |
| :---: | :---: |
| `0` | `0.0002` |
| `20` | `0.0012` |
| `40` | `0.0034` |
| `60` | `0.0056` |
| `80` | `0.0078` |
| `100` | `0.0025` |

By using **decision making** in Data Science, we can predict any temperature value for pressure and also pressure for temperature. One of the regression methods — **Polynomial Regression** — is used to analyze various temperature and pressure values.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Prediction:** Analyzes historical data to predict future events using **Regression** or **Classification**.
- **Optimization Formula:** $\text{Prediction} + \text{Data Analysis} + \text{Technique} = \text{Optimized Decision}$.
- **3 Prediction Steps:** Train on `70%` or `80%` historical data (known output) → Learn input-output relationship → Predict on `30%` or `20%` new test data (unknown output).
- **Decision Making Steps:** (1) Identify the problem → (2) Collect the data → (3) Analyze the data → (4) Interpret the result → (5) Make the decision.
- **Applications:** Marketing, risk management, strategic planning, better prediction, and streamlined operations (e.g., Temperature–Pressure analysis via Polynomial Regression).

</details>
