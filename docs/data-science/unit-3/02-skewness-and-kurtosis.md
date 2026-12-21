---
sidebar_position: 2
title: "Skewness and Kurtosis"
description: "Normal distribution properties, positive vs. negative skewness with curves, Pearson's 1st and 2nd skewness coefficients, kurtosis categories (leptokurtic, platykurtic, mesokurtic), and excess kurtosis formulation."
---

# Topic 2: Skewness and Kurtosis <span className="badge-10m">10 MARKS</span>

## Part A: Normal Distribution & Skewness <span className="badge-10m">10 MARKS</span>

### Symmetrical — Normal Distribution

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Symmetrical Normal Distribution Bell Curve" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="35" y1="155" x2="325" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="35" y1="20" x2="35" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <path d="M 45 153 C 100 150, 125 32, 180 32 C 235 32, 260 150, 315 153" fill="var(--ifm-color-primary)" fillOpacity="0.14" stroke="var(--ifm-color-primary)" strokeWidth="2.5" />
    <line x1="180" y1="32" x2="180" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="5,4" />
    <text x="180" y="174" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700">Mean = Median = Mode</text>
    <text x="275" y="42" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="600">Symmetrical</text>
    <text x="275" y="56" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="600">Normal Distribution</text>
  </svg>
</div>

### Probability Properties in Normal Distribution

- $\text{Mean} = \text{Median} = \text{Mode}$
- If $\text{Mean} = 0$ and $\text{Standard Deviation} = 1$, then it is a **standard normal distribution**.
- Normal distributions are **symmetrical** in nature.
- **But not all symmetrical distributions are normal.**
- We say the normal distribution is a probability distribution **without skewness**.

### Concept

There are **two types** of skewness in a distribution:
- **i) Positive skewness**
- **ii) Negative skewness**

### Comparison: Positive vs. Negative Skewness <span className="badge-5m">5 MARKS</span>

| Positive Skewness | Negative Skewness |
| :--- | :--- |
| $\text{Mean} > \text{Median} > \text{Mode}$ | $\text{Mean} < \text{Median} < \text{Mode}$ |
| **"Extreme"** data values are **larger** | **"Extreme"** data values are **smaller** |
| **"Increases"** the **mean** value of dataset | **"Decreases"** the **mean** value of dataset |
| Tail lies on the **right** side | Tail lies on the **left** side |

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 640 205" width="640" height="205" role="img" aria-label="Positive vs Negative Skewness Curves" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <text x="160" y="22" textAnchor="middle" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">Positive Skewness (Right Tail)</text>
    <line x1="30" y1="155" x2="295" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="30" y1="35" x2="30" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <path d="M 38 153 C 62 140, 75 45, 108 45 C 145 45, 165 135, 290 152" fill="#0ea5e9" fillOpacity="0.18" stroke="#0ea5e9" strokeWidth="2.5" />
    <line x1="108" y1="45" x2="108" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <line x1="138" y1="88" x2="138" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <line x1="176" y1="125" x2="176" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <text x="108" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Mode</text>
    <text x="138" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Median</text>
    <text x="176" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Mean</text>
    <text x="160" y="190" textAnchor="middle" fontSize="10.5" fill="var(--ifm-color-primary)" fontWeight="700">Mode &lt; Median &lt; Mean</text>

    <text x="480" y="22" textAnchor="middle" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">Negative Skewness (Left Tail)</text>
    <line x1="345" y1="155" x2="610" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="345" y1="35" x2="345" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <path d="M 352 152 C 475 135, 495 45, 532 45 C 565 45, 578 140, 602 153" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="2.5" />
    <line x1="464" y1="125" x2="464" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <line x1="502" y1="88" x2="502" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <line x1="532" y1="45" x2="532" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="1.5" strokeDasharray="4,3" />
    <text x="464" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Mean</text>
    <text x="502" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Median</text>
    <text x="532" y="170" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)" fontWeight="600">Mode</text>
    <text x="480" y="190" textAnchor="middle" fontSize="10.5" fill="var(--ifm-color-primary)" fontWeight="700">Mean &lt; Median &lt; Mode</text>
  </svg>
</div>

### Calculation of Skewness Coefficient <span className="badge-10m">10 MARKS</span>

There are **3 steps**:

#### Step 1: Find Pearson's 1st Coefficient of Skewness

Subtract the mode from the mean, then divide the difference by the standard deviation.

$$\text{Pearson's 1st coefficient} = \frac{\text{Mean} - \text{Mode}}{\text{Standard Deviation}}$$

- The value of Pearson's coefficient differs from **`-1` to `+1`**.
- If Pearson's coefficient $= \mathbf{-1}$, then **negative linear relationship of skewness**.
- If Pearson's coefficient $= \mathbf{+1}$, then **positive linear relationship of skewness**.

#### Step 2: Pearson's 2nd Coefficient of Skewness

Multiply the difference of mean and median by `3` and divide the product by the standard deviation.

$$\text{Pearson's 2nd coefficient} = \frac{3(\text{Mean} - \text{Median})}{\text{Standard Deviation}}$$

#### Step 3: Relate First and Second Coefficient of Skewness

$$\frac{\text{Mean} - \text{Mode}}{\cancel{\text{Standard Deviation}}} = \frac{3(\text{Mean} - \text{Median})}{\cancel{\text{Standard Deviation}}}$$

$$\therefore \quad \text{Mean} - \text{Mode} = 3(\text{Mean} - \text{Median})$$

### Properties of Calculation

- Skewness is between **`-0.5` and `+0.5`** → **"Data are nearly symmetrical"**.
- Skewness is between **`-1` and `-0.5`** → **negatively skewed**.
- Skewness is between **`+0.5` and `+1`** → **positively skewed**.
- If the skewness is negatively skewed or positively skewed (in those moderate bands), then the data are **slightly skewed**.

---

## Part B: Kurtosis <span className="badge-10m">10 MARKS</span>

### Definition <span className="badge-2m">2 MARKS</span>

It is used to represent / **measure "heaviness of tail"** in the distribution compared to a normal distribution.

### Concept

Kurtosis is divided into **three categories**:
- **Category 1:** Heavy tail — **+ve** for normal distribution
- **Category 2:** Lighter tail — **−ve** for normal distribution
- **Category 3:** Normal tail — Normal distribution

### Types of Kurtosis

According to the categories, kurtosis is of **three types**:
- **Type 1:** Positive relative to normal distribution — **Leptokurtic** (+ve mean / excess kurtosis)
- **Type 2:** Negative relative to normal distribution — **Platykurtic** (−ve mean / excess kurtosis)
- **Type 3:** Normal relative to normal distribution — **Mesokurtic** (zero mean / excess kurtosis)

**Example:**
Consider the problem to convert temperature to Celsius.
- **Solution:** In this conversion, the shape/sample pattern of temperature is **not changed**. **But, mean and variance only changed.**

### Structure of Kurtosis Types

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 460 220" width="460" height="220" role="img" aria-label="Kurtosis Types: Leptokurtic, Mesokurtic, Platykurtic" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="40" y1="185" x2="430" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="40" y1="20" x2="40" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <path d="M 60 183 C 145 182, 175 26, 220 26 C 265 26, 295 182, 380 183" fill="none" stroke="#ef4444" strokeWidth="2.5" />
    <path d="M 60 183 C 125 180, 155 78, 220 78 C 285 78, 315 180, 380 183" fill="none" stroke="#0ea5e9" strokeWidth="2.5" />
    <path d="M 60 183 C 110 175, 145 130, 220 130 C 295 130, 330 175, 380 183" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
    <text x="348" y="42" fontSize="11" fill="#ef4444" fontWeight="700">(+ve) Leptokurtic</text>
    <text x="348" y="56" fontSize="10" fill="var(--ifm-font-color-base)">Heavy tail (greater)</text>
    <text x="348" y="88" fontSize="11" fill="#0ea5e9" fontWeight="700">Normal Mesokurtic</text>
    <text x="348" y="102" fontSize="10" fill="var(--ifm-font-color-base)">Normal tail (0)</text>
    <text x="348" y="138" fontSize="11" fill="#f59e0b" fontWeight="700">(-ve) Platykurtic</text>
    <text x="348" y="152" fontSize="10" fill="var(--ifm-font-color-base)">Lighter tail (lesser)</text>
  </svg>
</div>

### Kurtosis Formulation <span className="badge-10m">10 MARKS</span>

- **Step 1:** Subtract the mean ($\bar{x}$) from each value ($x$) in the **4th central moment**:
  $$(x - \bar{x})^4$$
- **Step 2:** Find the summation:
  $$\sum (x - \bar{x})^4$$
- **Step 3:** Divide each deviation sum by the standard deviation raised to the 4th power ($\sigma^4$):
  $$\frac{\sum (x - \bar{x})^4}{\sigma^4}$$
- **Step 4:** Find the average of the above deviation:
  $$\text{kurt} = \frac{1}{n} \sum_{i=1}^{n} \frac{(x_i - \bar{x})^4}{\sigma^4}$$
- **Step 5:** Subtract `3` from the above result:
  $$\text{Kurtosis} = \text{kurt} - 3$$
  $$\text{Kurtosis} = \frac{1}{n} \sum_{i=1}^{n} \frac{(x_i - \bar{x})^4}{\sigma^4} - 3$$

### Characteristics of Kurtosis

- **i)** It is derived from the **excess kurtosis**: $\text{Kurtosis} = \text{kurt} - 3$.
- **ii)** If the kurtosis $> 3$ (excess kurtosis $> 0$), then:
  - Positive tail in normal distribution
  - **Leptokurtic**
  - Mean/peak is **greater**, with points in the tail
  - It has **more outliers**
  - Greater outlier impact
- **iii)** If the kurtosis $< 3$ (excess kurtosis $< 0$), then:
  - Negative tail in normal distribution
  - **Platykurtic**
  - Mean/peak is **lesser**, lighter (less points in tail)
  - It has **less outliers**
  - The kurtosis has **lesser impact**
- **iv)** If excess kurtosis $= 0$ (raw kurtosis $= 3$), then:
  - Normal tail in normal distribution
  - **Mesokurtic**
  - Mean $= 0$ (centered, normal peak — no excess points in tail)
  - **No outlier**
  - Excess kurtosis is `0`

:::note
In standard statistics terminology, raw kurtosis $3$ corresponds to **excess kurtosis** ($\text{kurt} - 3$) $= 0$ (**mesokurtic**). Raw kurtosis $> 3$ is **leptokurtic** (heavy-tailed) and $< 3$ is **platykurtic** (light-tailed).
:::

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Normal Distribution:** Symmetrical bell curve with $\text{Mean} = \text{Median} = \text{Mode}$ (if Mean $=0$, SD $=1$, it is standard normal).
- **Positive vs. Negative Skewness:** **Positive** ($\text{Mean} > \text{Median} > \text{Mode}$, right tail, larger extreme values); **Negative** ($\text{Mean} < \text{Median} < \text{Mode}$, left tail, smaller extreme values).
- **Pearson's Skewness Coefficients:** 1st $= \frac{\text{Mean}-\text{Mode}}{\text{SD}}$, 2nd $= \frac{3(\text{Mean}-\text{Median})}{\text{SD}}$, giving $\text{Mean}-\text{Mode} = 3(\text{Mean}-\text{Median})$. Values in `[-0.5, +0.5]` are nearly symmetrical.
- **Kurtosis Types:** Measures **heaviness of tail**—**Leptokurtic** (heavy tail, `+ve`), **Mesokurtic** (normal tail, `0`), and **Platykurtic** (lighter tail, `−ve`).
- **Excess Kurtosis Formula:** $\text{Kurtosis} = \frac{1}{n}\sum_{i=1}^n \frac{(x_i - \bar{x})^4}{\sigma^4} - 3$.

</details>
