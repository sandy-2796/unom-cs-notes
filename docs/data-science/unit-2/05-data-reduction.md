---
sidebar_position: 5
title: "Data Reduction"
description: "Data reduction techniques: Histogram, Clustering, Sampling (Cluster / SRSWOR & Stratified), Data Cube Aggregation, Data Compression (Lossless vs. Lossy), and Discretization operator."
---

# Topic 4: Data Reduction <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It is a **"process of reducing"** original data into a **smaller volume**.

## Usage

It ensures → **integrity (honesty) of data**.

## Methods Used (5 Reduction Methods)

1. **Dimensionality Reduction** — eliminates attributes
2. **Numerosity Reduction** — reduces original data volume
3. **Data Cube Aggregation** — simplifies data cube
4. **Data Compression** — data in less space
5. **Discretization** — converts continuous to discrete

```mermaid
flowchart TD
    Root["5 Data Reduction Methods"] --> M1["1. Dimensionality Reduction"]
    Root --> M2["2. Numerosity Reduction"]
    Root --> M3["3. Data Cube Aggregation"]
    Root --> M4["4. Data Compression"]
    Root --> M5["5. Discretization"]
    M1 --> DR1["Wavelet Transform"]
    M1 --> DR2["Principal Component Analysis (PCA)"]
    M1 --> DR3["Attribute Subset Selection"]
    M2 --> NR1["Parametric (Regression / Log-Linear)"]
    M2 --> NR2["Non-Parametric (Histogram / Clustering / Sampling)"]
```

---

## 1. Dimensionality Reduction (`DR`) <span className="badge-10m">10 MARKS</span>

Here, **Dimension** means → **Attribute** in the dataset.

**Definition:** Dimensionality Reduction (`DR`) **"eliminates" attributes** from a dataset to **reduce the original volume of data**.

### Types (3 Types)

1. **Wavelet Transform**
2. **Principal Component Analysis (PCA)**
3. **Attribute Subset Selection**

#### i) Wavelet Transform

- Consider dataset vector $A$.
- In this, **all attributes are converted to wavelets = numbers**.
- **Example:** `Gender` → `M = 1`, `F = 2`.
- Data vector ($A$) $\equiv$ Transformed vector ($A'$) of **equal length**.

#### ii) Principal Component Analysis (PCA)

- Identify $k$ independent tuples from $n$ attributes to represent the data.
- Dataset ($n$ attributes) $\xrightarrow{\text{represent as}}$ $k$ independent tuples.

#### iii) Attribute Subset Selection

- A larger dataset contains **redundant or repeated data**.
- Redundancy leads to **irrelevant results**.
- Therefore, **reduce the data into a subset**.

---

## 2. Numerosity Reduction <span className="badge-10m">10 MARKS</span>

**Definition:** It reduces original data volume into a **smaller form**.

### Types (2 Types)

- **i) Parametric**
- **ii) Non-parametric**

#### i) Parametric

- It stores **only data parameters**, not the actual values.
- Represented in **two forms**:

**Form 1 — Regression:**
Uses a linear equation of two variables:

$$y = mx + c$$

Where:
- $y$ → response attribute
- $x$ → predicted attribute
- $m, c$ → constants

**Form 2 — Log-Linear:**
Uses two or more **discrete attributes** to represent a set of tuples in $n$-attribute dimensions.

**Example:** A coin toss: outcomes $\{H, T\}$. To find the probability that head occurs ($E = \{H\}$):

$$\text{Probability} = \frac{n(E)}{n(S)} = \frac{1}{2}$$

#### ii) Non-Parametric

It reduces data by using various techniques to represent it in a model:
- **Histogram**
- **Clustering**
- **Sampling**

---

## Non-Parametric Techniques (Detailed)

### 1. Histogram <span className="badge-2m">2 MARKS</span>

- It is a **graph**.
- Represents **frequency distribution**.
- It uses the **binning method**.
- It is used to form **disjoint subsets** known as a **Bin or Bucket**.

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 320 190" width="320" height="190" role="img" aria-label="Histogram schematic" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="160" x2="290" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="28" y="28" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">y</text>
    <text x="295" y="164" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">x</text>
    <rect x="75" y="100" width="38" height="60" fill="var(--ifm-color-primary)" fillOpacity="0.7" stroke="var(--ifm-color-primary)" strokeWidth="1.5" />
    <rect x="135" y="55" width="38" height="105" fill="var(--ifm-color-primary)" fillOpacity="0.7" stroke="var(--ifm-color-primary)" strokeWidth="1.5" />
    <rect x="195" y="42" width="38" height="118" fill="var(--ifm-color-primary)" fillOpacity="0.7" stroke="var(--ifm-color-primary)" strokeWidth="1.5" />
  </svg>
</div>

---

## 2. Clustering <span className="badge-2m">2 MARKS</span>

- **Clustering** means **grouping**.
- The data objects are clustered as:
  - → **similar**
  - → **dissimilar**

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 320 190" width="320" height="190" role="img" aria-label="Clustering schematic" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="160" x2="290" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="160" x2="250" y2="30" stroke="var(--ifm-color-primary)" strokeWidth="2" strokeDasharray="5,4" />
    <text x="68" y="60" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="105" y="45" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="140" y="55" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="80" y="95" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="115" y="88" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <text x="62" y="130" fontSize="13" fill="#0ea5e9" fontWeight="700">★</text>
    <circle cx="170" cy="120" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="205" cy="95" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="235" cy="115" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="190" cy="145" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="225" cy="140" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="260" cy="130" r="4.5" fill="none" stroke="#f59e0b" strokeWidth="2" />
  </svg>
</div>

---

## 3. Sampling <span className="badge-5m">5 MARKS</span>

- Large data set (**population**) reduces into a smaller data set (**sample**).
- **Types:** There are **2 types**:
  1. **Cluster sample**
  2. **Stratified sample**

### 1) Cluster Sample

- Consider a large data set $D$.
- To find $M$ mutually disjoint subsets.
- **Implementation method used:** **`SRSWOR`** — **Simple Random Sampling Without Replacement**.
- **Condition used:** To find $n$ random samples $s$, then the generated cluster should satisfy:

$$s < M$$

### 2) Stratified Sample

- Consider a large data set $D$.
- To find $M$ mutually disjoint sets.
- **Implementation method used:** **Strata (Layer)**.
- **Condition:**
  $$\text{Each random sample} = \text{Each strata}$$
  - $\text{Sample}_1 = \text{Layer}_1$
  - $\vdots$
  - $\text{Sample}_n = \text{Layer}_n$

---

## 4. Data Cube Aggregation <span className="badge-5m">5 MARKS</span>

### Definition

It is a technique used to **aggregate** — collect data in a simpler form.

$$\text{Data} \xrightarrow{\text{aggregate}} \text{Simple form}$$

### Implementation Method

It represents data in a **Cube**.

**Example:** Quarterly sales (`Year 2018`, `Year 2019`, `Year 2020`) aggregated to yearly sales:

| Quarter (`Year 2018`) | Sales |
| :--- | :---: |
| $Q_1$ | \$24,000 |
| $Q_2$ | \$15,000 |
| $Q_3$ | \$10,000 |
| $Q_4$ | \$18,000 |

Aggregated Yearly Summary:

| Year | Sales |
| :---: | :---: |
| `2018` | \$61,000\* |
| `2019` | \$39,000 |
| `2020` | \$45,000 |

:::note
The handwritten summary table records **\$61,000** for 2018. Summing the four quarterly values directly gives $24{,}000 + 15{,}000 + 10{,}000 + 18{,}000 = 67{,}000$ (**\$67,000**).
:::

---

## 5. Data Compression <span className="badge-5m">5 MARKS</span>

### Definition

It is a method which applies:
- Modification
- Encoding
- Converting

to **the structure of data** → consumes **less space**.

### Usage

Data compression provides a **compact representation of information**.

### Types

It has **2 types**:
- **i) Lossless compression**
- **ii) Lossy compression**

```mermaid
flowchart LR
    Orig1["Original Data"] -->|"Lossless"| Comp["Compressed Data"]
    Comp -->|"Lossless"| Orig1
    Comp -->|"Lossy"| Orig2["Original Data (Approximated)"]
```

#### i) Lossless Compression

- It is an **encoding technique**.
- It allows simple and minimal data size.
- It uses a compression algorithm for reduction.
- **Original data size = Compressed data size** *(same data length / fully recoverable)*.

#### ii) Lossy Compression

- In this, the original data is **converted into some other information form** (approximated).
- **Example:** `Data Table` converted as `Image`.

---

## 6. Discretization Operator <span className="badge-5m">5 MARKS</span>

- It is a technique used to **divide** an attribute of **"continuous nature"** into **data with intervals**.

### Types (2 Types)

- **i) Top-down discretization**
- **ii) Bottom-up discretization**

#### i) Top-down Discretization

- Consider **1 (or) 2 couple of points**.
- **Divide** the whole set of attributes.
- **Repeat** the above till the end.
- It is called **Top-down** (or) **splitting**.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Histogram & Clustering:** **Histogram** groups continuous frequencies into disjoint bins/buckets; **Clustering** groups data objects by **similar** vs. **dissimilar** traits.
- **Sampling (Population → Sample):** **Cluster Sample** uses `SRSWOR` ($s < M$); **Stratified Sample** uses **Strata (Layers)** where $\text{Sample}_i = \text{Layer}_i$.
- **Data Cube Aggregation:** Aggregates detailed data (e.g., quarterly sales $Q_1$–$Q_4$) into a simpler cube summary (yearly sales).
- **Data Compression:** **Lossless** encoding preserves exact data upon recovery; **Lossy** converts data into an approximated form (e.g., table → image).
- **Discretization Operator:** Splits continuous attributes into intervals using **Top-down (splitting)** or **Bottom-up** discretization.

</details>
