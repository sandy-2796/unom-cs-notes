---
sidebar_position: 6
title: "Data Discretization"
description: "Definition, concept, supervised vs. unsupervised discretization, and the 5 major techniques: Histogram, Binning, Clustering, Decision Tree, and Mapping analysis."
---

# Topic 5: Data Discretization <span className="badge-5m">5 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It refers to the **"method of converting"** a **huge number of data values** → **into** a **smaller one**.

## Concept

$$\text{Attributes} \xrightarrow{\text{converted to}} \text{Finite set of intervals}$$

## Types of Discretization

```mermaid
flowchart TD
    Root["Types of Discretization"] --> Sup["Supervised"]
    Root --> Unsup["Unsupervised"]
    Sup --> SupD["It is based on 'class' data"]
    Unsup --> UnsupD["It is based on 'operation' performed"]
```

- **Supervised:** It is based on **"class" data**.
- **Unsupervised:** It is based on **"operation" performed**.

**Example:**
- `1–15` — child
- `15–25` — adult

---

## Various Techniques in Discretization <span className="badge-10m">10 MARKS</span>

There are **5 major Analysis Techniques**:

- **i)** **Histogram Analysis** — plot bar graph
- **ii)** **Binning Analysis** — grouping in bucket
- **iii)** **Clustering Analysis** — grouping within class
- **iv)** **Decision Tree Analysis** — Root to Child form
- **v)** **Mapping Analysis**

---

### i) Histogram Analysis

It is used to **"plot a bar graph"** for continuous frequency distribution.

**Example:**

| Age | Frequency Value (Category) |
| :--- | :--- |
| `1–15` | Adult\* |
| `15–20` | young |
| `21–35` | Mature |
| `> 35` | old |

:::note
In the handwritten notes, the `1–15` interval is labeled **child** on the previous and following pages (Binning and Clustering examples), while the Histogram table briefly wrote "Adult".
:::

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 420 220" width="420" height="220" role="img" aria-label="Histogram Analysis Bar Graph" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="50" y1="20" x2="50" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="50" y1="180" x2="395" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <rect x="75" y="65" width="52" height="115" fill="var(--ifm-color-primary)" fillOpacity="0.75" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="101" y="57" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">Adult*</text>
    <text x="101" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">1-15</text>
    <rect x="152" y="120" width="52" height="60" fill="var(--ifm-color-primary)" fillOpacity="0.75" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="178" y="112" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">young</text>
    <text x="178" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">15-20</text>
    <rect x="229" y="50" width="52" height="130" fill="var(--ifm-color-primary)" fillOpacity="0.75" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="255" y="42" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">mature</text>
    <text x="255" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">21-35</text>
    <rect x="306" y="32" width="52" height="148" fill="var(--ifm-color-primary)" fillOpacity="0.75" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="332" y="25" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">old</text>
    <text x="332" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">&gt;35</text>
  </svg>
</div>

---

### ii) Binning Analysis

It is used to group the data of **huge value** → into **smaller one**.

**Example:**
Consider the following Age values:

`1, 5, 9, 4, 7, 11, 14, 17, 18, 19, 31, 33, 36, 42, 44, 46, 70, 74, 78, 77`

By using the binning method, **four different buckets** are formed:

| Bucket | Age Range | Category | Values in Bucket |
| :--- | :--- | :--- | :--- |
| Bucket 1 | `1–15` | **child** | `1, 5, 9, 4, 7, 11, 14` |
| Bucket 2 | `15–20` | **young** | `17, 18, 19` |
| Bucket 3 | `21–35` | **Mature** | `31, 33` |
| Bucket 4 | `> 35` | **old** | `36, 42, 44, 46, 70, 74, 78, 77` |

```mermaid
flowchart LR
    B1["Bucket 1 (1-15: child): 1, 5, 9, 4, 7, 11, 14"]
    B2["Bucket 2 (15-20: young): 17, 18, 19"]
    B3["Bucket 3 (21-35: Mature): 31, 33"]
    B4["Bucket 4 (>35: old): 36, 42, 44, 46, 70, 74, 78, 77"]
```

---

### iii) Clustering Analysis

It forms the data by **"grouping with class intervals"**.

**Example:**
Consider **child (`1–15`)** and **Mature (`21–35`)** grouping.

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 360 210" width="360" height="210" role="img" aria-label="Clustering Analysis Grouping Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="40" y1="20" x2="40" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="40" y1="185" x2="335" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="40" y1="185" x2="310" y2="35" stroke="var(--ifm-color-primary)" strokeWidth="2" strokeDasharray="5,4" />
    <text x="90" y="65" fontSize="14" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="125" y="48" fontSize="14" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="150" y="75" fontSize="14" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="72" y="102" fontSize="14" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="112" y="100" fontSize="14" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="175" y="50" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">(child)</text>
    <circle cx="195" cy="155" r="5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="225" cy="138" r="5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="245" cy="162" r="5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="210" cy="122" r="5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <text x="258" y="132" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">(Mature)</text>
  </svg>
</div>

---

### iv) Decision Tree Analysis

- It follows a **Top-down hierarchy**.
- Top node is **"Root"**.
- Bottom nodes are **child**.

**Example:** Consider a Department Structure:

```mermaid
flowchart TD
    Root["Department"] --> M["Maths"]
    Root --> C["CSA"]
    M --> MS["Staff"]
    M --> MS1["Student-1"]
    M --> MS2["Student-2"]
    C --> CS["Staff"]
    C --> CS1["Student-1"]
```

---

### v) Mapping

It is used to represent the **"complex sequence of Data"** in **organized form**.

**Types:** There are **2 types** of Mapping:
- → **Top-down Mapping**
- → **Bottom-up Mapping**

| Feature | Top-down Mapping | Bottom-up Mapping |
| :--- | :--- | :--- |
| **Start** | Top | Bottom |
| **Start Information** | Generalized | Specialized |
| **End** | Down | Top (Up) |
| **End Information** | Specialized | Generalized |

```mermaid
flowchart TB
    Top["Top (Generalized)"] <-->|"Top-down / Bottom-up Mapping"| Bottom["Bottom (Specialized)"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition & Concept:** Converts a **huge number of data values** into a **smaller one** by mapping attributes to a **finite set of intervals**.
- **2 Types:** **Supervised** (based on `"class"` data) and **Unsupervised** (based on `"operation"` performed).
- **5 Major Techniques:** **Histogram Analysis** (bar graph for continuous frequency distribution), **Binning Analysis** (grouping values into buckets like `child`, `young`, `Mature`, `old`), **Clustering Analysis** (grouping by class intervals), **Decision Tree Analysis** (top-down Root-to-Child hierarchy), and **Mapping Analysis**.
- **Mapping Types:** **Top-down** (Generalized → Specialized) and **Bottom-up** (Specialized → Generalized).

</details>
