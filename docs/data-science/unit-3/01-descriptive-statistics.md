---
sidebar_position: 1
title: "Descriptive Statistics"
description: "Definition and 3 types of descriptive statistics: Distribution (frequency), Measures of Central Tendency (Mean, Median, Mode), and Variability/Dispersion (Range, Standard Deviation, Variance) with worked examples."
---

# Topic 1: Descriptive Statistics <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It **describes — shows — summarizes** the basic features of data structures set in **"summary measurements"**.

## Types

```mermaid
flowchart TD
    Root["Descriptive Statistics"] --> T1["(i) Distribution — Frequency value"]
    Root --> T2["(ii) Central Tendency — Average value"]
    Root --> T3["(iii) Variability / Dispersion — Spread value"]
```

- **i) Distribution** — It deals with **frequency value**.
- **ii) Central tendency** — It covers the **average value**.
- **iii) Variability / Dispersion** — It shows **spread value**.

---

## i) Distribution <span className="badge-5m">5 MARKS</span>

- It is also known as **"frequency distribution"**.
- The distribution consists of a **score or value**.
- A **graph or table** is used to summarize the frequency.

**Example:** Consider the following values of frequency:

| Class Interval | Age Distribution |
| :--- | :--- |
| `1–15` | child |
| `15–20` | young |
| `21–35` | Mature |
| `> 35` | old |

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 420 220" width="420" height="220" role="img" aria-label="Age Frequency Distribution Bar Graph" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="50" y1="20" x2="50" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="50" y1="180" x2="395" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <rect x="75" y="36" width="52" height="144" fill="var(--ifm-color-primary)" fillOpacity="0.72" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="101" y="28" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">child</text>
    <text x="101" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">1-15</text>
    <rect x="152" y="92" width="52" height="88" fill="var(--ifm-color-primary)" fillOpacity="0.72" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="178" y="84" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">young</text>
    <text x="178" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">15-20</text>
    <rect x="229" y="36" width="52" height="144" fill="var(--ifm-color-primary)" fillOpacity="0.72" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="255" y="28" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">Mature</text>
    <text x="255" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">21-35</text>
    <rect x="306" y="36" width="52" height="144" fill="var(--ifm-color-primary)" fillOpacity="0.72" stroke="var(--ifm-color-primary)" strokeWidth="1.5" rx="3" />
    <text x="332" y="28" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="600">old</text>
    <text x="332" y="198" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)">&gt;35</text>
  </svg>
</div>

---

## ii) Measure of Central Tendency <span className="badge-10m">10 MARKS</span>

It is used to estimate **"average / center / frequent response"** values.

**Methods used:**
- **i) Mean** — average
- **ii) Median** — center
- **iii) Mode** — frequent response

### i) Mean

- Common method to find average.
- Consider $N$ values such as $\{6, 8, 7, 10, 8, 4, 9\}$.

$$\text{Mean } (M) = \frac{\sum x}{N}$$

**Worked Example:**
- $x$ values given are: $\{6, 8, 7, 10, 8, 4, 9\}$
- $\sum x = 6 + 8 + 7 + 10 + 8 + 4 + 9 = 52$
- $N = 7$

$$\therefore \text{Mean } (M) = \frac{\sum x}{N} = \frac{52}{7} = 7.3$$

$$\boxed{\text{Mean} = 7.3}$$

:::note
The handwritten notes round $\frac{52}{7}$ to **7.3**. The exact rounded value is $\frac{52}{7} \approx 7.429$.
:::

### ii) Median

It defines the **center value** of data arranged in **ascending order**.

- Given data: $\{6, 8, 7, 10, 8, 4, 9\}$
- Ascending order: $\{4, 6, 7, \mathbf{8}, 8, 9, 10\}$
- Center value = Median

$$\boxed{\text{Median} = 8}$$

### iii) Mode

It refers to the **most frequent response value** in a given data set of ascending order.

- Given data: $x = \{6, 8, 7, 10, 8, 4, 9\}$
- Ascending order: $\{4, 6, 7, \mathbf{8, 8}, 9, 10\}$ (`8` occurred two times)

$$\boxed{\text{Mode} = 8}$$

---

## iii) Variability / Dispersion <span className="badge-10m">10 MARKS</span>

It is used to provide the idea of **"spread out response"**.

**Types of spread outs:**
- **Range**
- **Standard Deviation**
- **Variance**

### 1. Range <span className="badge-2m">2 MARKS</span>

It is used to determine **"how far the extreme values are"**.

$$\text{Range} = \text{highest value} - \text{lowest value}$$

**Example:**
- Consider a data set of $x = \{6, 8, 7, 10, 8, 4, 9\}$
- Ascending order: $\{4, 6, 7, 8, 8, 9, 10\}$

$$\text{Range} = 10 - 4 = 6$$

$$\boxed{\text{Range} = 6}$$

### 2. Standard Deviation ($s$ / $\sigma$) <span className="badge-10m">10 MARKS</span>

It is used to provide **"average amount of variability with how far each score lies from the mean"**.

**Steps:**
1. **List** the scores given with mean ($\bar{x}$).
2. Find the deviation by **subtracting** the mean from each score $(x - \bar{x})$.
3. **Square** each deviation $(x - \bar{x})^2$.
4. Find total of squared deviation $\sum(x - \bar{x})^2$.
5. Divide the sum of deviation by $N - 1$: $\dfrac{\sum(x - \bar{x})^2}{N - 1}$.
6. Find the result's square root $\sqrt{s^2}$.

**Example:** Consider the data set $x = \{6, 8, 7, 10, 8, 4, 9\}$.
- Ascending order: $\{4, 6, 7, 8, 8, 9, 10\}$
- $\text{Mean } (\bar{x}) = \dfrac{\sum x}{N} = \dfrac{4+6+7+8+8+9+10}{7} = \dfrac{52}{7} = 7.3$

| Dataset Numbers ($x$) | Deviation from Mean ($x - \bar{x}$) | Squared Deviation $(x - \bar{x})^2$ |
| :---: | :---: | :---: |
| `4` | $4 - 7.3 = -3.3$ | `10.89` |
| `6` | $6 - 7.3 = -1.3$ | `1.69` |
| `7` | $7 - 7.3 = -0.3$ | `0.09` |
| `8` | $8 - 7.3 = 0.7$ | `0.49` |
| `8` | $8 - 7.3 = 0.7$ | `0.49` |
| `9` | $9 - 7.3 = 1.7$ | `2.89` |
| `10` | $10 - 7.3 = 2.7$ | `7.29` |
| **Total: `52`** | | **Total: `23.83`** |

$$s = \sqrt{\frac{\sum(x - \bar{x})^2}{N - 1}} = \sqrt{\frac{23.83}{7 - 1}} = \sqrt{\frac{23.83}{6}} = \sqrt{3.971} = \mathbf{1.992}$$

:::note
Using the exact mean $\bar{x} = \frac{52}{7} \approx 7.429$ gives $\sum(x - \bar{x})^2 \approx 23.714$ and $s \approx 1.988$.
:::

### 3. Variance ($s^2$ / $\sigma^2$) <span className="badge-5m">5 MARKS</span>

The variance of a given dataset with relative mean is calculated by **"squaring the standard deviation value"**.

$$\therefore \text{Variance} = s^2$$

**Example:**
- $\bar{x} = 7.3$, $s = 1.992$

$$\therefore \text{Variance} = s^2 = (1.992)^2 = \mathbf{3.97}$$

:::note
Using the exact standard deviation $s \approx 1.988$ gives exact sample variance $s^2 \approx 3.952$.
:::

### Relationship Between Standard Deviation and Variance

$$\boxed{s = \sigma = \sqrt{\text{Variance}} \quad \text{or} \quad \text{Variance} = s^2 = \sigma^2}$$

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **3 Types of Descriptive Statistics:** **Distribution** (frequency values), **Central Tendency** (average/center/frequent response), and **Variability/Dispersion** (spread values).
- **Central Tendency:** **Mean** ($\frac{\sum x}{N}$), **Median** (center value in ascending order), and **Mode** (most frequent value). For $\{4, 6, 7, 8, 8, 9, 10\}$: Mean $= 7.3$ (exact $\approx 7.429$), Median $= 8$, Mode $= 8$.
- **Range:** $\text{highest} - \text{lowest}$ ($10 - 4 = 6$).
- **Standard Deviation & Variance:** Sample SD $s = \sqrt{\frac{\sum(x-\bar{x})^2}{N-1}}$ (`1.992`, exact $\approx 1.988$); Variance $s^2 = \text{SD}^2$ (`3.97`, exact $\approx 3.952$).

</details>
