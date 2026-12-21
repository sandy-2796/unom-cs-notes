---
sidebar_position: 5
title: "Pivot Table"
description: "Definition, dataset formats, usage, pandas pivot_table syntax and worked student marks example with output, plus the 9 aggregation functions used in pivot tables."
---

# Topic 3: Pivot Table <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It is a **"summary tool"** which **wraps up (or) summarizes up** the information from a **large table** of data.

## Dataset Used

Data stored in an **Excel spreadsheet** in **`.xls`** form (or) **`.csv`**.

## Usage

- Pivot table aggregates numeric columns using mathematical functions such as **`MEAN`**.
- It is used to **minimize the data view in columns**.

## General Form

```python
print(pd.pivot_table(df,
                     values="Marks",
                     index="Grade",
                     aggfunc="mean"))
```

---

## Example: Steps for Creating a Pivot Table <span className="badge-10m">10 MARKS</span>

- **Step 1:** Import the `pandas` library as `pd`.
- **Step 2:** Create a DataFrame (`pd.DataFrame`) with the student dataset.
- **Step 3:** Use pandas `pivot_table` to summarize `Marks` grouped by `Grade`.
- **Step 4:** Print the pivot table result.

```python
# Step 1: Import pandas library
import pandas as pd

# Step 2: Create DataFrame with dataset
df = pd.DataFrame({
    'ID':    {0: 23, 1: 43, 2: 12, 3: 13, 4: 67, 5: 89, 6: 90, 7: 56, 8: 34},
    'Name':  {0: 'RAM', 1: 'DEEPA', 2: 'YASH', 3: 'AMAN', 4: 'ARJUN',
              5: 'ADITHYA', 6: 'AKASH', 7: 'CHARLES', 8: 'DIVYA'},
    'Marks': {0: 89, 1: 97, 2: 45, 3: 78, 4: 56, 5: 76, 6: 81, 7: 87, 8: 100},
    'Grade': {0: 'B', 1: 'A', 2: 'F', 3: 'C', 4: 'E', 5: 'C', 6: 'B', 7: 'B', 8: 'A'}
})

# Step 3: Use pandas pivot_table
pd1 = pd.pivot_table(df,
                     values="Marks",
                     index="Grade",
                     aggfunc="mean")

# Step 4: Print the pivot table result
print(pd1)
```

:::note[Python Syntax Note]
Fixed handwritten syntax: `pd.DataFrame(...)` (capital `D` and `F`), consistent `'Marks'` column key matching `values="Marks"`, removed stray extra `(` in `pd1 = (pd.pivot_table(...)`, and lowercase `aggfunc="mean"` required by modern `pandas`.
:::

### Output

| Grade | Marks (Mean) | Calculation |
| :---: | :---: | :--- |
| **A** | `98.500000` | $\dfrac{97 + 100}{2} = \dfrac{197}{2} = 98.5$ |
| **B** | `85.666667` | $\dfrac{89 + 81 + 87}{3} = \dfrac{257}{3} \approx 85.666667$ |
| **C** | `77.000000` | $\dfrac{78 + 76}{2} = 77.0$ |
| **E** | `56.000000` | $56$ |
| **F** | `45.000000` | $45$ |

---

## Various Functions Used in Pivot Table <span className="badge-5m">5 MARKS</span>

| # | Function | Purpose |
| :-: | :--- | :--- |
| 1 | **`mean`** | Find the mean of given values |
| 2 | **`sum`** | Find the sum of given values |
| 3 | **`max`** | Identify the maximum value |
| 4 | **`min`** | Identify the minimum value |
| 5 | **`count`** | Count the total number of values |
| 6 | **`size`** | Identify the size of the given element (storage size) |
| 7 | **`std`** | Find standard deviation (`std`) of the given element |
| 8 | **`var`** | Find the variance of the given numbers |
| 9 | **`median`** | Find the median value (mid value or middle value) |
| 10 | **`first`** | Find the first element |
| 11 | **`last`** | Find the last element |
| 12 | **`quantile`** | Find the quantile value among different columns |

---

## Finding / Filling Missing Value in Pivot Table

To fill the **missing cell values** in a pivot table — **`"Null"`** is used.

## Key Elements Used in Pivot Table <span className="badge-5m">5 MARKS</span>

1. **Column value (`df`):** It creates the input table.
2. **`values`:** It defines the cells to be in the output of the pivot table.
3. **`index`:** It determines the unique leftmost column of the result (here, `Grade`).
4. **`aggfunc`:** It defines the function value used for aggregating the data in the pivot table (e.g., `mean`, `min`, `max`, `sum`, etc.).

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition:** A **summary tool** that wraps up / summarizes information from a large table (`.xls` or `.csv`) and minimizes column view.
- **Syntax:** `pd.pivot_table(df, values="Marks", index="Grade", aggfunc="mean")`.
- **4 Steps:** Import `pandas` → Create `pd.DataFrame` → Apply `pd.pivot_table` → `print()` output.
- **9 Functions:** `mean`, `sum`, `max`, `min`, `count`, `size`, `std`, `var`, and `median`.

</details>
