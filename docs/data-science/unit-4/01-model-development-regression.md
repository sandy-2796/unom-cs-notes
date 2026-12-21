---
sidebar_position: 1
title: "Model Development, Simple & Multiple Regression"
description: "Definition and 8 steps of Model Development in Data Science, Simple Linear Regression (y = mx + c), and Multiple Regression with Python examples and SVG plots."
---

# Topic 1: Model Development <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

Model Development in Data Science is an **"iterative" process** of:
- **i)** **Creating**
- **ii)** **Training**
- **iii)** **Refining**

the **model**, to:
- **extract** insights, and
- **make predictions**

from **data**.

---

## Steps for Model Development <span className="badge-10m">10 MARKS</span>

There are **8 Steps** in Model Development:

```mermaid
flowchart TD
    subgraph Creating["Creating"]
        S1["1. Problem Definition — formulation"] --> S2["2. Data Collection — preparation"]
        S2 --> S3["3. Data Understanding"]
        S3 --> S4["4. Model Selection"]
    end
    subgraph Training["Training"]
        S5["5. Model Training"] --> S6["6. Model Evaluation"]
    end
    subgraph Refining["Refining"]
        S7["7. Model Refinement"] --> S8["8. Model Deployment"]
    end
    S4 --> S5
    S6 --> S7
```

1. **Problem Definition** — formulation *(Creating)*
2. **Data Collection** — preparation *(Creating)*
3. **Data Understanding** *(Creating)*
4. **Model Selection** *(Creating)*
5. **Model Training** *(Training)*
6. **Model Evaluation** *(Training)*
7. **Model Refinement** *(Refining)*
8. **Model Deployment** *(Refining)*

---

## Simple and Multiple Regression <span className="badge-10m">10 MARKS</span>

### I. Simple Regression <span className="badge-5m">5 MARKS</span>

It is an association between **"two variables using a straight line"**.

Consider two variables $(x, y)$, then **Simple Linear Regression**:

$$y = mx + c$$

Where:
- $y$ = dependent variable
- $x$ = independent variable
- $m$ = slope
- $c$ = intercept (constant)

### II. Multiple Regression <span className="badge-5m">5 MARKS</span>

It is an association between **multiple variables**: Dependent and Independent using a straight-line equation.

Consider multiple $x$ variables and $y$, then the **Multiple Regression equation**:

$$y = m_1 x_1 + m_2 x_2 + \dots + m_n x_n + c$$

Where:
- $y$ = dependent variable
- $x_1, x_2, \dots, x_n$ = independent variables
- $m_1, m_2, \dots, m_n$ = slopes
- $c$ = intercept (constant)

---

## Example 1: Simple Regression Model (Predict Employee Salary)

- **Step 1:** Import the library files.
- **Step 2:** Read the data from user (`Salarydata.csv`).
- **Step 3:** Draw scatter plot.
- **Step 4:** Form single regression model (regression line).

```python
# Step 1: Import the library files
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.linear_model import LinearRegression

# Step 2: Read the data from user
data = pd.read_csv('Salarydata.csv')
data.head()

# Step 3: Draw scatter plot
plt.figure()
plt.scatter(data['Year Experience'], data['Salary'], c='blue')
plt.xlabel('Year Experience')
plt.ylabel('Salary')
plt.show()

# Step 4: Form single regression model (regression line)
x = data['Year Experience'].values.reshape(-1, 1)
y = data['Salary'].values.reshape(-1, 1)

reg = LinearRegression()
reg.fit(x, y)
```

:::note[Python Syntax Note]
Fixed handwritten syntax: `import matplotlib.pyplot as plt`, `data['Year Experience']` / `data['Salary']` (square brackets instead of parentheses), `reshape(-1, 1)` spelling, and `LinearRegression()`.
:::

### Output: Scatter Plot & Regression Line

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 600 225" width="600" height="225" role="img" aria-label="Simple Linear Regression Scatter Plot and Fitted Line" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <text x="150" y="20" textAnchor="middle" fontSize="11.5" fill="var(--ifm-font-color-base)" fontWeight="700">Step 3: Scatter Plot</text>
    <line x1="55" y1="30" x2="55" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="185" x2="265" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="48" y="185" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">0</text>
    <text x="48" y="155" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">4000</text>
    <text x="48" y="125" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">8000</text>
    <text x="48" y="95" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">12000</text>
    <text x="48" y="65" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">16000</text>
    <text x="48" y="38" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">20000</text>
    <text x="95" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">2</text>
    <text x="135" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">4</text>
    <text x="175" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">6</text>
    <text x="215" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">8</text>
    <text x="255" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">10</text>
    <circle cx="72" cy="170" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="88" cy="158" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="105" cy="152" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="122" cy="134" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="140" cy="122" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="158" cy="108" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="176" cy="96" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="195" cy="80" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="215" cy="68" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="235" cy="54" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="252" cy="40" r="2.8" fill="var(--ifm-color-primary)" />

    <text x="450" y="20" textAnchor="middle" fontSize="11.5" fill="var(--ifm-font-color-base)" fontWeight="700">Step 4: Fitted Regression Line</text>
    <line x1="355" y1="30" x2="355" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="355" y1="185" x2="565" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="348" y="185" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">0</text>
    <text x="348" y="155" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">4000</text>
    <text x="348" y="125" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">8000</text>
    <text x="348" y="95" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">12000</text>
    <text x="348" y="65" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">16000</text>
    <text x="348" y="38" textAnchor="end" fontSize="8.5" fill="var(--ifm-font-color-base)">20000</text>
    <text x="395" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">2</text>
    <text x="435" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">4</text>
    <text x="475" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">6</text>
    <text x="515" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">8</text>
    <text x="555" y="199" textAnchor="middle" fontSize="8.5" fill="var(--ifm-font-color-base)">10</text>
    <line x1="368" y1="172" x2="556" y2="38" stroke="#ef4444" strokeWidth="2.5" />
    <circle cx="372" cy="170" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="405" cy="152" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="440" cy="122" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="476" cy="96" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="515" cy="68" r="2.8" fill="var(--ifm-color-primary)" />
    <circle cx="552" cy="40" r="2.8" fill="var(--ifm-color-primary)" />
  </svg>
</div>

---

## Example 2: Multiple Regression Model (3D Scatter Plot)

```python
# Step 1: Import library files
import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from mpl_toolkits.mplot3d import Axes3D

# Step 2: Read the data
data = pd.read_csv('Advert_Agency.csv')

# Step 3: Forming the data frame
x = data['TV'].values
y = data['Newspaper'].values
z = data['Ratio'].values

# Step 4: Plot 3D scatter plot
fig = plt.figure(2)
ax = fig.add_subplot(111, projection='3d')
ax.scatter3D(x, y, z, color='blue', marker='.')
ax.set_xlabel('TV')
ax.set_ylabel('Newspaper')
ax.set_zlabel('Ratio')
plt.show()
```

:::note[Python Syntax Note]
Fixed handwritten imports and method names: `matplotlib.pyplot as plt`, `sklearn.metrics.mean_squared_error`, `mpl_toolkits.mplot3d.Axes3D`, `fig.add_subplot(111, projection='3d')` (modern replacement for `Axes3D(fig)`), and lowercase `color='blue'`.
:::

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Model Development:** Iterative process of **Creating**, **Training**, and **Refining** a model to extract insights and make predictions from data.
- **8 Steps:** (1) Problem Definition, (2) Data Collection, (3) Data Understanding, (4) Model Selection *(Creating)* → (5) Model Training, (6) Model Evaluation *(Training)* → (7) Model Refinement, (8) Model Deployment *(Refining)*.
- **Simple Linear Regression:** $y = mx + c$ (straight-line association between two variables).
- **Multiple Regression:** $y = m_1 x_1 + m_2 x_2 + \dots + m_n x_n + c$ (multiple independent variables).
- **Implementation:** Use `pandas.read_csv`, `reshape(-1, 1)` for 1-feature arrays, `LinearRegression().fit(x, y)`, and `matplotlib.pyplot` for 2D/3D plots.

</details>
