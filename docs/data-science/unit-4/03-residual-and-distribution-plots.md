---
sidebar_position: 3
title: "Residual Plot & Distribution Plot"
description: "Residual plot definition, equation, good vs. bad pattern residuals, residual analysis, response equation, and Distribution plots (dist plot / histplot and joint plot) with Python examples and SVG schematics."
---

# Residual Plot & Distribution Plot <span className="badge-10m">10 MARKS</span>

## Part A: Residual Plot (Topic 3) <span className="badge-10m">10 MARKS</span>

### Definition <span className="badge-2m">2 MARKS</span>

The **vertical distance** between the **observed** and **predicted** value in the **regression line**.

### Equation

$$\text{Residual } (\varepsilon) = y - y'$$

$$\text{Residual} = \text{Observed value} - \text{Predicted value}$$

Where:
- $\varepsilon \Rightarrow$ Residual
- $y \Rightarrow$ Observed value
- $y' \Rightarrow$ Predicted value

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 215" width="380" height="215" role="img" aria-label="Residual vertical distance from regression line" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="185" x2="345" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="175" x2="295" y2="35" stroke="var(--ifm-color-primary)" strokeWidth="2.5" strokeDasharray="6,4" />
    <line x1="125" y1="134" x2="125" y2="90" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="125" cy="90" r="3.5" fill="#ef4444" />
    <circle cx="125" cy="134" r="3.5" fill="var(--ifm-color-primary)" />
    <line x1="185" y1="99" x2="185" y2="132" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="185" cy="132" r="3.5" fill="#ef4444" />
    <circle cx="185" cy="99" r="3.5" fill="var(--ifm-color-primary)" />
    <line x1="235" y1="70" x2="235" y2="42" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="235" cy="42" r="3.5" fill="#ef4444" />
    <circle cx="235" cy="70" r="3.5" fill="var(--ifm-color-primary)" />
    <text x="278" y="27" fontSize="11" fill="var(--ifm-color-primary)" fontWeight="700" textAnchor="middle">Regression line</text>
    <text x="295" y="102" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="600" textAnchor="middle">Vertical distance</text>
    <text x="295" y="116" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="600" textAnchor="middle">from regression line</text>
    <text x="295" y="130" fontSize="10.5" fill="#ef4444" fontWeight="700" textAnchor="middle">= Residual (ε)</text>
  </svg>
</div>

### Usage

Residual plot is used to **assess how well the model fits the data**.

---

### Types of Residual Plot <span className="badge-5m">5 MARKS</span>

A residual plot places the **residual value** on the **y-axis** and the **independent variable** on the **x-axis**.

There are **two types** in Residual Plot:
1. **Good Pattern Residual**
2. **Bad Pattern Residual**

#### 1. Good Pattern Residual

- **Definition:** The **random scattering of points** around the horizontal line (`0`) is known as a **good pattern residual**.

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Good Pattern Residual Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="165" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="165" x2="325" y2="165" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="92" x2="320" y2="92" stroke="var(--ifm-color-primary)" strokeWidth="2" strokeDasharray="6,4" />
    <circle cx="70" cy="60" r="3" fill="#22c55e" />
    <circle cx="88" cy="120" r="3" fill="#22c55e" />
    <circle cx="110" cy="76" r="3" fill="#22c55e" />
    <circle cx="128" cy="135" r="3" fill="#22c55e" />
    <circle cx="148" cy="52" r="3" fill="#22c55e" />
    <circle cx="168" cy="108" r="3" fill="#22c55e" />
    <circle cx="188" cy="68" r="3" fill="#22c55e" />
    <circle cx="208" cy="138" r="3" fill="#22c55e" />
    <circle cx="228" cy="56" r="3" fill="#22c55e" />
    <circle cx="250" cy="118" r="3" fill="#22c55e" />
    <circle cx="272" cy="74" r="3" fill="#22c55e" />
    <circle cx="295" cy="128" r="3" fill="#22c55e" />
    <text x="185" y="182" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700">Random scattering around horizontal line</text>
  </svg>
</div>

#### 2. Bad Pattern Residual

- In the diagram below, a **U-shape curve pattern** is formed by the residuals.
- Therefore, it is a **bad pattern residual**.

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Bad Pattern U-Shape Residual Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="165" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="165" x2="325" y2="165" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="92" x2="320" y2="92" stroke="var(--ifm-color-primary)" strokeWidth="2" />
    <circle cx="68" cy="36" r="3" fill="#ef4444" />
    <circle cx="84" cy="54" r="3" fill="#ef4444" />
    <circle cx="104" cy="82" r="3" fill="#ef4444" />
    <circle cx="128" cy="116" r="3" fill="#ef4444" />
    <circle cx="155" cy="138" r="3" fill="#ef4444" />
    <circle cx="182" cy="146" r="3" fill="#ef4444" />
    <circle cx="210" cy="136" r="3" fill="#ef4444" />
    <circle cx="236" cy="112" r="3" fill="#ef4444" />
    <circle cx="262" cy="78" r="3" fill="#ef4444" />
    <circle cx="282" cy="52" r="3" fill="#ef4444" />
    <circle cx="298" cy="36" r="3" fill="#ef4444" />
    <text x="185" y="182" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700">U-shape curve pattern = Bad Pattern Residual</text>
  </svg>
</div>

### Residual Plot Analysis

- **i)** In most residual analysis, the errors (residuals) are **independent and normally distributed**.
- **ii)** Some degree of error prevents predicting `100%` accuracy *(note: handwritten states "predict 100% accuracy" referring to the goal of checking error)*.
- **iii)** The response in residual analysis is defined by the below equation:

$$\text{Response} = \text{Deterministic (successfully predicted)} + \text{Stochastic Error (Residual)}$$

---

## Part B: Distribution Plot (Topic 4) <span className="badge-10m">10 MARKS</span>

### Definition <span className="badge-2m">2 MARKS</span>

The **Distribution plot** provides a high-level interface for drawing:
- **attractive**
- **informative**

**statistical graphics**.

### Usage

Distribution plot is used to **"visualize the data in a graph"** — comparing the range and distribution of groups in numerical data.

### Types

There are **two types** of distribution plot:
1. **`dist` plot (`histplot` / `distplot`)**
2. **`joint` plot (`jointplot`)**

---

### 1. Dist Plot

**Definition:** A **univariate** set of observations plotted as a **histogram** is known as a **dist plot**.

**Example:**

```python
import seaborn as sns

# Set the background style of the plot
sns.set_style('whitegrid')
sns.histplot(df['total_bill'], kde=False, color='blue', bins=30)
```

:::note[Python Syntax Note]
`sns.distplot` was deprecated and removed in newer Seaborn versions in favor of `sns.histplot(df['total_bill'], kde=False, color='blue', bins=30)` (the legacy syntax from the notes is `sns.distplot(df['total_bill'], kde=False, color='blue', bins=30)`).
:::

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 210" width="380" height="210" role="img" aria-label="Univariate Histogram Dist Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="48" y1="20" x2="48" y2="175" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="48" y1="175" x2="350" y2="175" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="38" y="177" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">0</text>
    <text x="38" y="147" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">5</text>
    <text x="38" y="117" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">10</text>
    <text x="38" y="87" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">15</text>
    <text x="38" y="57" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">20</text>
    <text x="38" y="28" textAnchor="end" fontSize="9.5" fill="var(--ifm-font-color-base)">25</text>
    <rect x="65" y="165" width="22" height="10" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="87" y="152" width="22" height="23" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="109" y="115" width="22" height="60" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="131" y="68" width="22" height="107" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="153" y="45" width="22" height="130" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="175" y="60" width="22" height="115" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="197" y="34" width="22" height="141" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="219" y="55" width="22" height="120" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="241" y="96" width="22" height="79" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="263" y="128" width="22" height="47" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <rect x="285" y="152" width="22" height="23" fill="#3b82f6" fillOpacity="0.72" stroke="#3b82f6" />
    <text x="105" y="193" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">10</text>
    <text x="165" y="193" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">20</text>
    <text x="225" y="193" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">30</text>
    <text x="285" y="193" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">40</text>
    <text x="330" y="193" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">50</text>
  </svg>
</div>

---

### 2. Joint Plot

**Definition:** It is used to draw a plot of **two variables** with a **bivariate** graph.

**Example:**

```python
import seaborn as sns

# Set the background style of the plot
sns.set_style('whitegrid')
sns.jointplot(x='total_bill', y='tip', data=df)
```

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 340 240" width="340" height="240" role="img" aria-label="Bivariate Joint Plot Schematic" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <rect x="45" y="18" width="20" height="42" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="65" y="28" width="20" height="32" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="85" y="14" width="20" height="46" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="105" y="34" width="20" height="26" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="125" y="42" width="20" height="18" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="145" y="48" width="20" height="12" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="165" y="52" width="20" height="8" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />

    <line x1="40" y1="68" x2="40" y2="205" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="40" y1="205" x2="255" y2="205" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <circle cx="70" cy="180" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="92" cy="160" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="110" cy="148" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="132" cy="138" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="158" cy="118" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="178" cy="108" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="204" cy="94" r="3" fill="var(--ifm-color-primary)" />
    <circle cx="222" cy="84" r="3" fill="var(--ifm-color-primary)" />

    <rect x="262" y="165" width="38" height="16" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="262" y="149" width="54" height="16" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="262" y="133" width="30" height="16" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="262" y="117" width="18" height="16" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />
    <rect x="262" y="101" width="10" height="16" fill="#3b82f6" fillOpacity="0.55" stroke="#3b82f6" />

    <text x="148" y="227" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="700">total_bill vs tip (Bivariate Joint Plot)</text>
  </svg>
</div>

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Residual Definition:** Vertical distance between observed and predicted value: $\varepsilon = y - y'$. Assesses how well a regression model fits the data.
- **Good vs. Bad Pattern Residual:** **Good pattern** = random scattering of points around the horizontal line; **Bad pattern** = structured curve (e.g., U-shape).
- **Residual Response Equation:** $\text{Response} = \text{Deterministic (successfully predicted)} + \text{Stochastic Error (Residual)}$.
- **Distribution Plots:** High-level interface for attractive, informative statistical graphics — **`dist plot`** (`sns.histplot`, univariate histogram) and **`joint plot`** (`sns.jointplot`, bivariate plot of two variables).

</details>
