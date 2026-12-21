---
sidebar_position: 7
title: "ANOVA (Analysis of Variance)"
description: "ANOVA definition, F-ratio formula, 5 related terms (Mean, Variance, Standard Deviation, Population, Sample), need for ANOVA vs. t-test, working steps, and full worked teaching-method example."
---

# Topic 6: ANOVA Table (Analysis of Variance) <span className="badge-10m">10 MARKS</span>

## 1. ANOVA

**ANOVA** — **AN**alysis **O**f **VA**riance.

## 2. Definition <span className="badge-2m">2 MARKS</span>

It is a **"statistical test"** used to determine if there are **statistically significant differences** between the **means of 3 (or) more groups**, by comparing the **variance between the groups** to **within the groups**.

## 3. ANOVA Formula <span className="badge-2m">2 MARKS</span>

$$F = \frac{\text{variance of between groups}}{\text{variance of within groups}}$$

---

## 4. Terms Related to ANOVA <span className="badge-5m">5 MARKS</span>

There are **5 terms**:

### 1. Mean

It is the average of all values:

$$\bar{x} = \frac{\sum x}{n}$$

### 2. Variance ($\sigma^2$)

It is the squared difference value of each value and the mean, summed and divided by $n$:

$$\text{Variance } (\sigma^2) = \frac{\sum (x - \bar{x})^2}{n}$$

Where:
- $x$ — value given for each group
- $n$ — number of values
- $\bar{x}$ — mean

### 3. Standard Deviation ($\sigma$)

It is the square root value of variance:

$$\text{Standard Deviation } (\sigma) = \sqrt{\sigma^2} = \sqrt{\frac{\sum (x - \bar{x})^2}{n}}$$

### 4. Population

All the elements considered in a group.
- **Example:** College students count in India.

### 5. Sample

It is a **subset of a population**.
- **Example:** College students in Chennai.

---

## Need for ANOVA <span className="badge-2m">2 MARKS</span>

- If there are only **1 (or) 2 groups** taken as sample, then we can use a **`t`-test**.
- But in the case of **more than 2 groups**, then the **ANOVA** concept is used.

---

## Working Steps

- **Step 1:** Calculate the **variance within** each group.
- **Step 2:** Calculate the **variance between** the groups.
- **Step 3:** Use the **F-ratio** formula:

$$\text{F-Ratio} = \frac{\text{variation between groups}}{\text{variation within groups}}$$

---

## Worked Example <span className="badge-10m">10 MARKS</span>

**Problem:** Perform ANOVA and find whether there is any significant difference between the teaching methods.

### Given Data — Teaching Method

| Lecture | Workshop | Online Learning |
| :---: | :---: | :---: |
| `80` | `55` | `70` |
| `85` | `34` | `65` |
| `78` | `43` | `74` |
| `83` | `54` | `77` |

### Define Hypotheses

- **Null Hypothesis ($H_0$):** Exam scores of the students in the 3 teaching methods are **equal**.
  $$H_0 : \mu_{\text{lecture}} = \mu_{\text{workshop}} = \mu_{\text{online}}$$
- **Alternate Hypothesis ($H_1$):** There is a **difference** in scores.
  $$H_1 : \text{At least one } \mu \text{ is different}$$

$$F = \frac{\text{Between group variance}}{\text{Within group variance}} = \frac{MS_{\text{between}}}{MS_{\text{within}}}$$

### Step 1: Group Means

$$A_{\text{lecture}} = \frac{80 + 85 + 78 + 83}{4} = 81.4$$

:::note
The exact arithmetic mean for Lecture is $\frac{326}{4} = \mathbf{81.5}$ (which is also used in Step 2 below).
:::

$$A_{\text{workshop}} = \frac{55 + 34 + 43 + 54}{4} = 46.5$$

$$A_{\text{online}} = \frac{70 + 65 + 74 + 77}{4} = 71.5$$

*(Grand mean $\bar{x}_G = \frac{81.5 + 46.5 + 71.5}{3} = 66.5$.)*

### Step 2: Variance Between Groups ($SS_{\text{between}}$)

$$SS_{\text{between}} = 4 \left[(81.5 - 66.5)^2 + (46.5 - 66.5)^2 + (71.5 - 66.5)^2\right]$$

$$SS_{\text{between}} = 4(225 + 400 + 25) = \mathbf{2600}$$

### Step 3: Variance Within Groups ($SS_{\text{within}}$)

$$SS_w = \sum_{\text{groups}} SS_i$$

$$SS_w = 29 + 297 + 81 = \mathbf{407}$$

### Step 4: Calculate $F$-Ratio

$$F = \frac{MS_{\text{between}}}{MS_{\text{within}}} = \mathbf{28.7}$$

:::note
In the handwritten notes, Step 4 writes $\frac{SS_{\text{between}}}{SS_{\text{within}}} = 28.7$, though the number `28.7` actually comes from dividing the **mean squares**: $MS_{\text{between}} = \frac{2600}{3 - 1} = 1300$ and $MS_{\text{within}} = \frac{407}{12 - 3} = \frac{407}{9} \approx 45.22$, giving $F = \frac{1300}{45.22} \approx \mathbf{28.75}$.
:::

### Step 5: Significance Check

The handwritten notes state: *"Table value for F-statistics at 5% significance is `0.000123`."*

:::note
`0.000123` is actually the **p-value** for $F = 28.75$ with $(2, 9)$ degrees of freedom (since $0.000123 < 0.05$, we reject $H_0$; the 5% critical F-table value is $F_{0.05}(2, 9) \approx 4.26$, and $28.75 > 4.26$).
:::

### Step 6: Conclusion

Since the test is significant ($0.000123 < 0.05$ / calculated $F = 28.75 > 4.26$):
**$\therefore$ Reject the Null Hypothesis ($H_0$)** — there **is a significant difference** in exam scores among the three teaching methods.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **ANOVA (Analysis of Variance):** Statistical test comparing means of **3 or more groups** (use **`t`-test** for 1 or 2 groups).
- **F-Ratio Formula:** $F = \frac{\text{variance between groups}}{\text{variance within groups}} = \frac{MS_{\text{between}}}{MS_{\text{within}}}$.
- **5 Related Terms:** **Mean** ($\bar{x} = \frac{\sum x}{n}$), **Variance** ($\sigma^2$), **Standard Deviation** ($\sigma = \sqrt{\sigma^2}$), **Population** (entire group), and **Sample** (subset of population).
- **Worked Example:** Lecture (`81.5`), Workshop (`46.5`), Online (`71.5`), Grand mean (`66.5`), $SS_{\text{between}} = 2600$, $SS_{\text{within}} = 407$, $F \approx 28.75$ ($p \approx 0.000123 < 0.05$) $\Rightarrow$ **Reject $H_0$**.

</details>
