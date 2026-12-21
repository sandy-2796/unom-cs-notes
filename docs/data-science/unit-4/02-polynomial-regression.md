---
sidebar_position: 2
title: "Polynomial Regression"
description: "Definition, curve-fit concept, nth-degree polynomial equation, 3 major types (Linear, Quadratic, Cubic), applications, and Python Temperature vs. Pressure implementation with scatter and fitted curve plots."
---

# Topic 5: Polynomial Regression <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It is a form of **Regression Analysis** in which the relationship between:
- dependent variable — $y$
- independent variable — $x$

are **non-linear** & have **$n^{\text{th}}$ degree**.

---

## Concept <span className="badge-5m">5 MARKS</span>

1. It forms a **curve fit** (e.g., U-shaped curve).
2. It adds **least square error ($\varepsilon$)**.
3. **Equation:**

$$y = \beta_0 x^0 + \beta_1 x^1 + \beta_2 x^2 + \beta_3 x^3 + \dots + \beta_n x^n + \varepsilon$$

*(where $\beta_0 x^0 = \beta_0$)*

Where:
- $y$ = Dependent variable
- $x$ = Independent variable ($x^0, x^1, x^2, x^3, \dots, x^n$)
- $\beta$ ($\beta_0, \beta_1, \beta_2, \beta_3, \dots, \beta_n$) = Coefficient terms in polynomial
- $\varepsilon$ = Error term

---

## Types of Polynomial Regression <span className="badge-5m">5 MARKS</span>

There are **3 major types** in polynomial regression:

| Polynomial Name | General Form | Degree | Example |
| :--- | :--- | :---: | :--- |
| **Linear polynomial** (`degree = 1`) | $y = \beta_0 x^0 + \beta_1 x^1$ | `1` | $x + 3 = 0$ |
| **Quadratic polynomial** (`degree = 2`) | $y = \beta_0 x^0 + \beta_1 x^1 + \beta_2 x^2$ | `2` | $5x^2 + 4x + 2 = 0$ |
| **Cubic polynomial** (`degree = 3`) | $y = \beta_0 x^0 + \beta_1 x^1 + \beta_2 x^2 + \beta_3 x^3$ | `3` | $17x^3 + 10x^2 + 9x - 5 = 0$ |

---

## Usage

1. Identify the growth range
2. Check the disease progress
3. Environmental studies
4. Economic rate
5. Financial prediction

**Example:** Predicting the **pressure** using the **temperature** *(fixed handwriting `"fresher"` → `"pressure"`)*.

---

## Python Implementation: Temperature vs. Pressure <span className="badge-10m">10 MARKS</span>

```python
# Step 1: Import Library files
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures

# Step 2: Reading the data
data = pd.read_csv('Temp_Pressure.csv')

# Step 3: Formation of data frame
x = data[['Temperature']].values
y = data['Pressure'].values

# Step 4: Plot scatter plot
plt.figure()
plt.scatter(data['Temperature'], data['Pressure'], color='blue')
plt.xlabel('Temperature')
plt.ylabel('Pressure')
plt.show()

# Linear regression fit (does not fit well)
reg = LinearRegression()
reg.fit(x, y)
```

:::note[Python Syntax Note]
Fixed handwritten syntax: `import matplotlib.pyplot as plt`, `from sklearn.linear_model import LinearRegression`, `from sklearn.preprocessing import PolynomialFeatures`, `pd.read_csv(...)`, `data[['Temperature']].values` (2D feature matrix required by scikit-learn), and `LinearRegression()`.
:::

### Linear Regression Fit Output (Does Not Fit)

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Temperature vs Pressure Linear Fit" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="55" y1="20" x2="55" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="180" x2="355" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="18" y="100" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" transform="rotate(-90 18 100)" textAnchor="middle">Pressure</text>
    <text x="205" y="210" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" textAnchor="middle">Temperature</text>
    <text x="55" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">0</text>
    <text x="111" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">20</text>
    <text x="167" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">40</text>
    <text x="223" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">60</text>
    <text x="279" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">80</text>
    <text x="335" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">100</text>
    <text x="46" y="182" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.00</text>
    <text x="46" y="148" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.05</text>
    <text x="46" y="114" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.10</text>
    <text x="46" y="80" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.15</text>
    <text x="46" y="46" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.20</text>
    <text x="46" y="25" textAnchor="end" fontSize="9" fill="var(--ifm-font-color-base)">0.25</text>
    <line x1="55" y1="178" x2="335" y2="30" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,4" />
    <circle cx="55" cy="176" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="111" cy="174" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="167" cy="168" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="223" cy="126" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="279" cy="84" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="335" cy="36" r="3.5" fill="var(--ifm-color-primary)" />
  </svg>
</div>

Here, the data does **not** support **Linear Regression**. $\therefore$ We go for **Polynomial Regression**.

```python
# Step 5: Fitting the polynomial regression
poly = PolynomialFeatures(degree=2)
x_poly = poly.fit_transform(x)
poly_reg = LinearRegression()
poly_reg.fit(x_poly, y)

# Step 6: Visualizing report
plt.figure()
plt.scatter(x, y, color='blue')
plt.plot(x, poly_reg.predict(x_poly), color='red')
plt.xlabel('Temperature')
plt.ylabel('Pressure')
plt.show()
```

### Polynomial Regression Fit Output (Curves Smoothly)

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Temperature vs Pressure Polynomial Curve Fit" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="55" y1="20" x2="55" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="180" x2="355" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="18" y="100" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" transform="rotate(-90 18 100)" textAnchor="middle">Pressure</text>
    <text x="205" y="210" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" textAnchor="middle">Temperature</text>
    <text x="55" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">0</text>
    <text x="111" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">20</text>
    <text x="167" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">40</text>
    <text x="223" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">60</text>
    <text x="279" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">80</text>
    <text x="335" y="195" textAnchor="middle" fontSize="9.5" fill="var(--ifm-font-color-base)">100</text>
    <path d="M 55 176 Q 165 178, 223 126 T 335 36" fill="none" stroke="var(--ifm-color-primary)" strokeWidth="2.5" />
    <circle cx="55" cy="176" r="3.5" fill="#ef4444" />
    <circle cx="111" cy="174" r="3.5" fill="#ef4444" />
    <circle cx="167" cy="168" r="3.5" fill="#ef4444" />
    <circle cx="223" cy="126" r="3.5" fill="#ef4444" />
    <circle cx="279" cy="84" r="3.5" fill="#ef4444" />
    <circle cx="335" cy="36" r="3.5" fill="#ef4444" />
  </svg>
</div>

Here, the **Polynomial Regression** fits **pressure using temperature**.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition:** Regression analysis where the relationship between dependent ($y$) and independent ($x$) variables is **non-linear** with **$n^{\text{th}}$ degree**.
- **Equation:** $y = \beta_0 x^0 + \beta_1 x^1 + \beta_2 x^2 + \dots + \beta_n x^n + \varepsilon$ (forms a curve fit minimizing least square error).
- **3 Major Types:** **Linear** (`degree = 1`), **Quadratic** (`degree = 2`), and **Cubic** (`degree = 3`).
- **Applications:** Growth range, disease progress, environmental studies, economic rate, and financial prediction (e.g., Pressure vs. Temperature).
- **Implementation:** Use `PolynomialFeatures(degree=2)` → `fit_transform(x)` → `LinearRegression().fit(x_poly, y)`.

</details>
