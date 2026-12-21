---
sidebar_position: 4
title: "Data Integration & Data Transformation"
description: "Data integration (global/local schema, tight & loose coupling) and Data transformation (normalization: min-max, z-score, decimal scaling; discretization; and generalization)."
---

# Data Integration & Data Transformation <span className="badge-10m">10 MARKS</span>

## Part A: Data Integration <span className="badge-5m">5 MARKS</span>

### Definition

Data integration is the process of **combining data from multiple sources** into a **single unified view** (global schema) for analysis and reporting.

- **Data sources:** Databases, Data cubes, Flat files, etc.
- **Triple scheme:** $\langle G, S, M \rangle$
  - **$G$:** Global schema
  - **$S$:** Source (local) schema
  - **$M$:** Mapping between $G$ and $S$

```mermaid
flowchart TD
    G["Global Schema (G) — Mediated Schema"] --> W1["Wrapper 1"]
    G --> W2["Wrapper 2"]
    G --> W3["Wrapper 3"]
    W1 --> S1["Source 1 (Local Schema S1)"]
    W2 --> S2["Source 2 (Local Schema S2)"]
    W3 --> S3["Source 3 (Local Schema S3)"]
```

### Coupling Types

- **Tight Coupling:** Data is physically pulled from different sources and combined into a single physical repository (e.g., Data Warehouse).
- **Loose Coupling:** Data stays in the original source databases; queries are processed dynamically through a unified interface when needed.

---

## Part B: Data Transformation <span className="badge-10m">10 MARKS</span>

### Definition

Data transformation converts data into **forms appropriate for mining and analysis**.

### Normalization Techniques <span className="badge-10m">10 MARKS</span>

#### i) Min-Max Normalization

Scales an attribute value $v_i$ linearly to a new target range $[\text{new\_min}_A, \text{new\_max}_A]$:

$$v_i' = \frac{v_i - \min_A}{\max_A - \min_A}(\text{new\_max}_A - \text{new\_min}_A) + \text{new\_min}_A$$

**Example:**
- $\min_A =$ \$1,200
- $\max_A =$ \$9,800
- $[\text{new\_min}_A, \text{new\_max}_A] = [0.0, 1.0]$
- $v_i$ (map value) $=$ \$73,600

$$v_i' = \frac{73{,}600 - 1{,}200}{9{,}800 - 1{,}200}(1.0 - 0.0) + 0.0$$

:::note
Evaluating directly with the handwritten bounds (`$1,200` and `$9,800`) gives $\frac{72{,}400}{8{,}600} \approx 8.419$ (since `$73,600` is outside `$1,200`–`$9,800`). With the standard textbook bounds (`$12,000` and `$98,000`), it evaluates to $\frac{73{,}600 - 12{,}000}{98{,}000 - 12{,}000} \approx 0.716$.
:::

---

#### ii) Zero-Score (Z-Score) Normalization

It is used to find the value for attribute $A$ in terms of:
- **i)** Mean ($\bar{A}$)
- **ii)** Standard deviation ($\sigma_A$)

**General Form:**

$$v_i' = \frac{v_i - \bar{A}}{\sigma_A}$$

Where:
- $A$ — attribute
- $\bar{A}$ — mean
- $\sigma_A$ — standard deviation
- $v_i$ — value observed
- $v_i'$ — new value of z-score

**Example:**
Consider mean value $\bar{A} =$ \$54,000, standard deviation $\sigma_A =$ \$16,000, value $v_i =$ \$73,600:

$$v_i' = \frac{73{,}600 - 54{,}000}{16{,}000} = 1.225$$

---

#### iii) Decimal Scaling Normalization

**Definition:** This method normalizes the value by **"moving the decimal point in the value"**.

**General Form:**

$$v_i' = \frac{v_i}{10^j}$$

Where:
- $v_i$ — value of observation
- $j$ — number of decimal places
- $v_i'$ — new range of value in decimal scaling

**Example:**
Consider numbers between `-986` to `917`.
- `-986` → 3 digits
- `917` → 3 digits ($j = 3$)

$$v_i' = \frac{-986}{10^3} \text{ to } \frac{917}{10^3} \implies \mathbf{-0.986 \text{ to } 0.917}$$

---

### Data Discretization (Overview) <span className="badge-5m">5 MARKS</span>

**Definition:** It is the process of converting **continuous data** → into a **set of data intervals (discrete)**.

**Usage:** Discretization is used in supervised and unsupervised Machine Learning techniques.

**Methods used (2 methods):**
1. **Top-down splitting**
2. **Bottom-up merging**

**Example:** Consider the `age` attribute with 4 different categories:

| Category | Continuous Range | Discrete Interval |
| :--- | :--- | :--- |
| 1. Kids | age `0` to `10` | `0–10` |
| 2. Youth | age `11` to `20` | `11–20` |
| 3. Adults | age `21` to `50` | `21–50` |
| 4. Senior | age greater than `50` | `≥ 50` |

---

### Data Generalization <span className="badge-5m">5 MARKS</span>

**Definition:** It is used to **"convert"** a **low-level data attribute** → into a **high-level data attribute**.

**Methods used:**
1. **`OLAP`** — Online Analytical Processing
2. **`AOI`** — Attribute-Oriented Induction

**Usage:** Clear format of picture data.

**Example:** Consider the age categories data set: `(10, 30)`.
Converting the given low-level ages `(10, 30)` into high-level range gives: **`(young, old)`**.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Data Integration:** Combines multiple sources into a unified view $\langle G, S, M \rangle$ using **Tight Coupling** (physical warehouse) or **Loose Coupling** (dynamic queries).
- **Min-Max Normalization:** $v_i' = \frac{v_i - \min_A}{\max_A - \min_A}(\text{new\_max}_A - \text{new\_min}_A) + \text{new\_min}_A$.
- **Z-Score Normalization:** $v_i' = \frac{v_i - \bar{A}}{\sigma_A}$ (for $\bar{A}=54{,}000$, $\sigma_A=16{,}000$, $v_i=73{,}600 \Rightarrow v_i'=1.225$).
- **Decimal Scaling:** $v_i' = \frac{v_i}{10^j}$ (e.g., `-986` to `917` with $j=3$ becomes `-0.986` to `0.917`).
- **Discretization & Generalization:** **Discretization** converts continuous data to discrete intervals (Top-down splitting / Bottom-up merging); **Generalization** maps low-level values to high-level concepts using `OLAP` or `AOI` (e.g., `(10, 30)` → `(young, old)`).

</details>

