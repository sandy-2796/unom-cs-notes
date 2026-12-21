---
sidebar_position: 3
title: "Box Plot & Interquartile Range (IQR)"
description: "Horizontal and vertical box plots, the 5-number summary (Median, Lower Quartile, Upper Quartile, Minimum, Maximum), worked odd (n=15) and even (n=14) examples, and IQR."
---

# Topic 3: Box Plot & Interquartile Range (IQR) <span className="badge-10m">10 MARKS</span>

## Box Plot Orientations

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 480 180" width="480" height="180" role="img" aria-label="Horizontal and Vertical Box Plot Orientations" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <text x="150" y="28" textAnchor="middle" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">Horizontal Box Plot</text>
    <line x1="45" y1="75" x2="95" y2="75" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="62" x2="45" y2="88" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <rect x="95" y="54" width="110" height="42" fill="var(--ifm-color-primary)" fillOpacity="0.22" stroke="var(--ifm-color-primary)" strokeWidth="2" />
    <line x1="152" y1="54" x2="152" y2="96" stroke="var(--ifm-color-primary)" strokeWidth="2.5" />
    <line x1="205" y1="75" x2="255" y2="75" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="255" y1="62" x2="255" y2="88" stroke="var(--ifm-font-color-base)" strokeWidth="2" />

    <text x="380" y="28" textAnchor="middle" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">Vertical Box Plot</text>
    <line x1="380" y1="45" x2="380" y2="70" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="366" y1="45" x2="394" y2="45" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <rect x="358" y="70" width="44" height="65" fill="var(--ifm-color-primary)" fillOpacity="0.22" stroke="var(--ifm-color-primary)" strokeWidth="2" />
    <line x1="358" y1="104" x2="402" y2="104" stroke="var(--ifm-color-primary)" strokeWidth="2.5" />
    <line x1="380" y1="135" x2="380" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="366" y1="160" x2="394" y2="160" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
  </svg>
</div>

## Definition <span className="badge-2m">2 MARKS</span>

A graphical way to display a data set that shows:
- **i)** the **5-number summary** of data, and
- **ii)** the **plot of data spread**.

---

## The 5 Summary Values in Box Plot <span className="badge-5m">5 MARKS</span>

- **i) Median:** It is the **middle number** of given data in **increasing order**.
- **ii) Lower Quartile (`Q1`, 25th percentile):** It is the median of the **"Lower half"**.
- **iii) Upper Quartile (`Q3`, 75th percentile):** It is the median of the **"Upper half"**.
- **iv) Minimum value:** It is the **smallest value** in the given data set.
- **v) Maximum value:** It is the **largest value** in the given data set.

---

## Worked Examples <span className="badge-10m">10 MARKS</span>

### Sum 1: Odd Number of Data Set ($n = 15$)

Given data:

`14, 19, 100, 27, 54, 52, 93, 50, 61, 87, 68, 85, 75, 82, 95`

Number of data values in the set $= 15$.

#### Step 1: Find Median

Arrange the data set in ascending order:

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | **8** | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Value** | 14 | 19 | 27 | 50 | 52 | 54 | 61 | **68** | 75 | 82 | 85 | 87 | 93 | 95 | 100 |

$$\text{Median} = \mathbf{68}$$

#### Step 2: Find Lower Quartile ($Q_1$)

Lower half: `14, 19, 27, [50], 52, 54, 61`

$$\text{Lower Quartile } (Q_1) = \mathbf{50}$$

#### Step 3: Find Upper Quartile ($Q_3$)

Upper half: `75, 82, 85, [87], 93, 95, 100`

$$\text{Upper Quartile } (Q_3) = \mathbf{87}$$

#### Step 4: Find Minimum Value

$$\text{Minimum value} = \mathbf{14}$$

#### Step 5: Find Maximum Value

$$\text{Maximum value} = \mathbf{100}$$

#### Box Plot for Sum 1

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 560 175" width="560" height="175" role="img" aria-label="Box Plot for Sum 1: Min=14, Q1=50, Median=68, Q3=87, Max=100" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="40" y1="130" x2="520" y2="130" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="40" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">0</text>
    <text x="88" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">10</text>
    <text x="136" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">20</text>
    <text x="184" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">30</text>
    <text x="232" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">40</text>
    <text x="280" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">50</text>
    <text x="328" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">60</text>
    <text x="376" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">70</text>
    <text x="424" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">80</text>
    <text x="472" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">90</text>
    <text x="520" y="150" textAnchor="middle" fontSize="10" fill="var(--ifm-font-color-base)">100</text>

    <line x1="107.2" y1="80" x2="280" y2="80" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="107.2" y1="68" x2="107.2" y2="92" stroke="var(--ifm-font-color-base)" strokeWidth="2.5" />
    <rect x="280" y="56" width="177.6" height="48" fill="var(--ifm-color-primary)" fillOpacity="0.22" stroke="var(--ifm-color-primary)" strokeWidth="2" rx="2" />
    <line x1="366.4" y1="56" x2="366.4" y2="104" stroke="var(--ifm-color-primary)" strokeWidth="3" />
    <line x1="457.6" y1="80" x2="520" y2="80" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="520" y1="68" x2="520" y2="92" stroke="var(--ifm-font-color-base)" strokeWidth="2.5" />

    <text x="107" y="54" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="700">Min (14)</text>
    <text x="280" y="42" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="700">Q1 (50)</text>
    <text x="366" y="42" textAnchor="middle" fontSize="10.5" fill="var(--ifm-color-primary)" fontWeight="700">Median (68)</text>
    <text x="458" y="42" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="700">Q3 (87)</text>
    <text x="515" y="54" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="700">Max (100)</text>
  </svg>
</div>

---

### Sum 2: Even Number of Data Set ($n = 14$)

Ascending order (removing `100`):

| Position | 1 | 2 | 3 | 4 | 5 | 6 | **7** | **8** | 9 | 10 | 11 | 12 | 13 | 14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Value** | 14 | 19 | 27 | 50 | 52 | 54 | **61** | **68** | 75 | 82 | 85 | 87 | 93 | 95 |

#### Step 1: Find Median

$$\text{Median} = \frac{61 + 68}{2} = \frac{129}{2} = \mathbf{64.5}$$

#### Step 2: Find Lower Quartile ($Q_1$)

Lower half: `14, 19, 27, [50], 52, 54, 61`

$$\text{Lower Quartile } (Q_1) = \mathbf{50}$$

#### Step 3: Find Upper Quartile ($Q_3$)

Upper half: `68, 75, 82, 85, 87, 93, 95`

$$\text{Upper Quartile } (Q_3) = \mathbf{87}$$

:::note
In Sum 2, the handwritten notes circle **87** as $Q_3$. Counting from the exact middle of the 7-element upper half (`68, 75, 82, [85], 87, 93, 95`), the exact median of the upper half is **85**.
:::

#### Step 4: Find Minimum Value

$$\text{Minimum value} = \mathbf{14}$$

#### Step 5: Find Maximum Value

$$\text{Maximum value} = \mathbf{95}$$

---

## Interquartile Range (IQR) <span className="badge-5m">5 MARKS</span>

The **Interquartile Range (IQR)** measures the spread of the middle **50%** of the data between the lower quartile ($Q_1$) and the upper quartile ($Q_3$):

$$\text{IQR} = Q_3 - Q_1$$

**For Sum 1 ($Q_1 = 50, \; Q_3 = 87$):**

$$\text{IQR} = 87 - 50 = \mathbf{37}$$

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Box Plot:** Graphical display showing the **5-number summary** and data spread in **Horizontal** or **Vertical** orientation.
- **5-Number Summary:** **Minimum**, **Lower Quartile (`Q1`, 25th percentile)**, **Median (`Q2`)**, **Upper Quartile (`Q3`, 75th percentile)**, and **Maximum**.
- **Odd vs. Even Median:** For odd $n$ (Sum 1, $n=15$), median is the single middle element (`68`). For even $n$ (Sum 2, $n=14$), median is the average of the two middle elements ($\frac{61+68}{2} = 64.5$).
- **Interquartile Range (IQR):** $\text{IQR} = Q_3 - Q_1$ (for Sum 1: $87 - 50 = 37$).

</details>
