---
sidebar_position: 2
title: "Data Pre-Processing"
description: "Overview of data pre-processing: definition, 5 tools & methods (sampling, transformation, denoising, imputation, normalization), and the 6 key steps of data pre-processing."
---

# Topic 2: Data Pre-Processing (Overview) <span className="badge-10m">10 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

It is a process of **data preparation** that describes the **type of processing** performed on **raw data** to prepare **"formatted data"**.

---

## Tools & Methods for Pre-Processing <span className="badge-5m">5 MARKS</span>

1. **Sampling:** **Select** a subset from a large population of data.
2. **Transformation:** **Manipulate** raw data to produce a single input.
3. **Denoising:** **Remove** noise from data.
4. **Imputation:** **Replace** missing values using statistical tools.
5. **Normalization:** **Organize** the data sample range (**scale range**), like `0` to `1`.

---

## Key Steps in Data Pre-Processing <span className="badge-10m">10 MARKS</span>

There are **six steps** in data pre-processing:

```mermaid
flowchart TD
    S1["(i) Data Profiling"] --> S2["(ii) Data Cleaning"]
    S2 --> S3["(iii) Data Reduction"]
    S3 --> S4["(iv) Data Transformation"]
    S4 --> S5["(v) Data Enrichment"]
    S5 --> S6["(vi) Data Validation"]
```

- **i)** Data profiling
- **ii)** Data cleaning
- **iii)** Data reduction
- **iv)** Data transformation
- **v)** Data enrichment
- **vi)** Data validation

---

### i) Data Profiling

- It is the process of:
  - Examining
  - Analyzing
  - Reviewing

  **data** to collect **statistics about its quality**.
- It is done by a **survey** on existing data.
- It **identifies**:
  - → problem at hand
  - → significant attributes
  - → **forms** hypothesis of features → analyzes to propose **ML task**.

---

### ii) Data Cleaning

- **Goal:** To **identify and fix** the problems in data.
- **Process:**
  - Identify → **wrong / inaccurate / incomplete / irrelevant** data.
  - Fix → **delete / modify / replace** the problem data.

---

### iii) Data Reduction

- **Goal:** To **reduce** the volume of data, **without affecting** its original **meaning / value / analysis result**.
- **Usage:** Easy to **work** with smaller data sets and provides **faster analysis**.

---

### iv) Data Transformation

- **Goal:** To **convert** raw data into a **specific format** required for analysis / modeling.
- **Steps involved:**
  - Normalization
  - Aggregation
  - Generalization
  - Attribute construction

---

### v) Data Enrichment

- **Goal:** To **enhance / improve** existing data by **adding extra information** from external or secondary sources.
- **Usage:** Increases data **value and accuracy** for decision making.

---

### vi) Data Validation

- **Goal:** To **verify and ensure** that the prepared data is **accurate, complete, consistent, and ready** for modeling.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition:** Data preparation that processes **raw data** into **formatted data**.
- **5 Tools & Methods:** **Sampling** (subset), **Transformation** (single input), **Denoising** (remove noise), **Imputation** (replace missing values), and **Normalization** (scale range, e.g., `0` to `1`).
- **6 Key Steps:** **Data Profiling** → **Data Cleaning** → **Data Reduction** → **Data Transformation** → **Data Enrichment** → **Data Validation**.
- **Data Profiling:** Examines, analyzes, and reviews data to measure quality and propose the ML task.

</details>
