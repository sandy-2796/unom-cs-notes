---
sidebar_position: 6
title: "Correlation Statistics"
description: "Definition of correlation, general functional form, properties of the correlation coefficient (+1, 0, -1), Python scatter plot examples, and output visualizations."
---

# Topic 5: Correlation Statistics <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

Correlation is a **coefficient** which is used to measure the **relationship between two variables**.

## General Form

Consider the input: `"x"`, Output $= f(x)$.

The above function $f(x)$ is used to find the functional relationship between the two variables for **PREDICTION**.

---

## Properties of Correlation Coefficient <span className="badge-5m">5 MARKS</span>

There are **3 properties**:

- **i) `+1`:** It provides a **perfect positive linear relationship** between the variables.
  - *Example:* Average.
- **ii) `0`:** **NO linear relationship** between the two variables.
- **iii) `-1`:** It has a **perfect negative linear relationship** between the variables.
  - *Example:* Workers working vs. hours remaining.

---

## Examples for Correlation Statistics <span className="badge-10m">10 MARKS</span>

### i) Perfect Positive Linear Relationship (`+1`)

```python
import matplotlib
matplotlib.use('Agg')
import pandas as pd
import matplotlib.pyplot as plt
from IPython.display import Image

data = {
    'Hours_work_Before_training': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'Calorie_Burnage':            [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200]
}

df = pd.DataFrame(data)
df.plot(
    x='Hours_work_Before_training',
    y='Calorie_Burnage',
    kind='scatter'
)
plt.savefig('plot.png')
Image('plot.png')
```

:::note[Python Syntax Note]
Fixed handwritten imports/typos: `import matplotlib.pyplot as plt`, `from IPython.display import Image`, `pd.DataFrame(data)`, `'Calorie_Burnage'`, and `plt.savefig('plot.png')`.
:::

#### Output

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 230" width="380" height="230" role="img" aria-label="Perfect Positive Linear Relationship Scatter Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="55" y1="20" x2="55" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="185" x2="355" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="18" y="105" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" transform="rotate(-90 18 105)" textAnchor="middle">Calorie Burnage</text>
    <text x="205" y="216" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" textAnchor="middle">Hours_work_Before_training (H.W.B.T)</text>
    <text x="45" y="188" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="end">0</text>
    <text x="45" y="148" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="end">50</text>
    <text x="45" y="108" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="end">100</text>
    <text x="45" y="68" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="end">150</text>
    <text x="45" y="28" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="end">200</text>
    <text x="55" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">0</text>
    <text x="111" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">2</text>
    <text x="167" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">4</text>
    <text x="223" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">6</text>
    <text x="279" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">8</text>
    <text x="335" y="199" fontSize="9.5" fill="var(--ifm-font-color-base)" textAnchor="middle">10</text>
    <circle cx="55" cy="185" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="83" cy="169" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="111" cy="153" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="139" cy="137" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="167" cy="121" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="195" cy="105" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="223" cy="89" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="251" cy="73" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="279" cy="57" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="307" cy="41" r="3.5" fill="var(--ifm-color-primary)" />
    <circle cx="335" cy="25" r="3.5" fill="var(--ifm-color-primary)" />
  </svg>
</div>

---

### ii) No Linear Relationship (`0`)

```python
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np
from IPython.display import Image

np.random.seed(0)

# Concatenate multiple sample groups (duration1..duration5, pulse1..pulse5)
duration = np.concatenate([duration1, duration2, duration3, duration4, duration5])
pulse = np.concatenate([pulse1, pulse2, pulse3, pulse4, pulse5])

df = pd.DataFrame({
    'Duration': duration,
    'Pulse': pulse
})

df.plot(
    x='Duration',
    y='Pulse',
    kind='scatter'
)
plt.savefig('plot1.png')
Image('plot1.png')
```

:::note[Python Syntax Note]
Added missing curly braces `{ ... }` in `pd.DataFrame({'Duration': duration, 'Pulse': pulse})`, corrected `import matplotlib.pyplot as plt`, `from IPython.display import Image`, and `plt.savefig('plot1.png')`.
:::

#### Output

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="No Linear Relationship Scatter Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="55" y1="20" x2="55" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="55" y1="180" x2="355" y2="180" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <text x="18" y="100" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" transform="rotate(-90 18 100)" textAnchor="middle">Pulse</text>
    <text x="205" y="208" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700" textAnchor="middle">Duration</text>
    <circle cx="80" cy="48" r="2.8" fill="#f59e0b" />
    <circle cx="80" cy="90" r="2.8" fill="#f59e0b" />
    <circle cx="80" cy="145" r="2.8" fill="#f59e0b" />
    <circle cx="120" cy="70" r="2.8" fill="#f59e0b" />
    <circle cx="120" cy="130" r="2.8" fill="#f59e0b" />
    <circle cx="160" cy="38" r="2.8" fill="#f59e0b" />
    <circle cx="160" cy="112" r="2.8" fill="#f59e0b" />
    <circle cx="160" cy="160" r="2.8" fill="#f59e0b" />
    <circle cx="200" cy="60" r="2.8" fill="#f59e0b" />
    <circle cx="200" cy="138" r="2.8" fill="#f59e0b" />
    <circle cx="240" cy="45" r="2.8" fill="#f59e0b" />
    <circle cx="240" cy="105" r="2.8" fill="#f59e0b" />
    <circle cx="240" cy="155" r="2.8" fill="#f59e0b" />
    <circle cx="280" cy="75" r="2.8" fill="#f59e0b" />
    <circle cx="280" cy="128" r="2.8" fill="#f59e0b" />
    <circle cx="320" cy="42" r="2.8" fill="#f59e0b" />
    <circle cx="320" cy="98" r="2.8" fill="#f59e0b" />
    <circle cx="320" cy="152" r="2.8" fill="#f59e0b" />
  </svg>
</div>

---

### iii) Perfect Negative Linear Relationship (`-1`)

When one variable increases while the other decreases linearly, the correlation coefficient is **`-1`**.

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Perfect Negative Linear Relationship Scatter Plot" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="155" x2="325" y2="155" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <circle cx="70" cy="35" r="3.5" fill="#ef4444" />
    <circle cx="105" cy="53" r="3.5" fill="#ef4444" />
    <circle cx="140" cy="71" r="3.5" fill="#ef4444" />
    <circle cx="175" cy="89" r="3.5" fill="#ef4444" />
    <circle cx="210" cy="107" r="3.5" fill="#ef4444" />
    <circle cx="245" cy="125" r="3.5" fill="#ef4444" />
    <circle cx="280" cy="143" r="3.5" fill="#ef4444" />
    <text x="185" y="177" textAnchor="middle" fontSize="11" fill="var(--ifm-font-color-base)" fontWeight="700">Negative Linear Relationship (r = -1)</text>
  </svg>
</div>

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition:** Correlation is a coefficient measuring the strength and direction of the relationship between two variables for **prediction**.
- **`+1` (Perfect Positive):** Both variables rise together along a straight line (e.g., `Hours_work_Before_training` vs. `Calorie_Burnage`).
- **`0` (No Linear Relationship):** Points show no straight-line trend (e.g., `Duration` vs. `Pulse`).
- **`-1` (Perfect Negative):** One variable rises while the other decreases linearly (e.g., workers vs. hours remaining).

</details>
