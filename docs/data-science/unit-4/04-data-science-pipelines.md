---
sidebar_position: 4
title: "Data Science Pipelines"
description: "Concept, definition, 5 features/usage, and the 6 stages of Data Science Pipelines: Obtaining data, Cleaning data, Visualizing data, Modeling data, Interpreting data, and Revisiting model."
---

# Topic 5: Pipeline (Data Science Pipelines) <span className="badge-10m">10 MARKS</span>

## Concept

- The **collection of processes** that **transform** **raw data** into an **actionable business answer**.

```mermaid
flowchart LR
    Raw["Raw data"] --> Trans["Transform"] --> Ans["Actionable business answer"]
```

- **Source data** is moved into the **destination** via a **pipeline**:

```mermaid
flowchart LR
    Src["Source data"] -->|"moved (pipeline)"| Dest["Destination"]
```

## Definition <span className="badge-2m">2 MARKS</span>

The **data science pipeline** refers to the **process & tools** used to collect raw data from various sources, and in a **comprehensive format to the destination**:
- **i)** analyze the data, and
- **ii)** present the result.

---

## Features (Usage) of Pipelines <span className="badge-5m">5 MARKS</span>

There are **5 features**:
1. **Scalable data processing**
2. **Cloud-based access**
3. **Data processing in isolation**
4. **Self-service data access**
5. **Disaster recovery**

---

## Working of Data Science Pipelines <span className="badge-10m">10 MARKS</span>

There are **6 stages** in DS pipelines:

```mermaid
flowchart TD
    S1["1. Obtaining data"] --> S2["2. Cleaning data"]
    S2 --> S3["3. Visualizing data"]
    S3 --> S4["4. Modeling data"]
    S4 --> S5["5. Interpreting data"]
    S5 --> S6["6. Revisiting model"]
```

The various stages are:
1. Obtaining data
2. Cleaning data
3. Visualizing data
4. Modeling data
5. Interpreting data
6. Revisiting model

---

### 1. Obtaining Information

- It is used to represent the **location** where the data is taken.
- **The locations are (5):**
  - **i)** Survey
  - **ii)** Feedback
  - **iii)** Historical purchase order
  - **iv)** Industry trend
  - **v)** Other source
- **The formats of information are:**
  - → Internal files
  - → External files
  - → Third-party sources

### 2. Cleaning Data

- Remove missing values, duplicates, errors, and irrelevant records so the dataset is accurate and ready for analysis.

### 3. Visualizing Data

- Represent the cleaned data graphically (charts, histograms, scatter plots, box plots) to discover patterns, trends, and outliers.

### 4. Modeling Data

- Select and train suitable statistical or machine learning models (e.g., Regression, Classification, Clustering) on the prepared data.

### 5. Interpreting Data

- Evaluate the model output and explain the insights in clear business terms for decision making.

### 6. Revisiting Model

- Continuously monitor model performance with new live data, retrain, and refine the model when accuracy drops or business needs change.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Concept:** Collection of processes that **transform raw data into an actionable business answer** by moving source data to destination.
- **Definition:** Process & tools used to collect raw data from various sources, analyze it, and present the result in a comprehensive format.
- **5 Features:** Scalable data processing, Cloud-based access, Data processing in isolation, Self-service data access, and Disaster recovery.
- **6 Pipeline Stages:** (1) Obtaining data (5 locations: survey, feedback, historical purchase order, industry trend, other source) → (2) Cleaning data → (3) Visualizing data → (4) Modeling data → (5) Interpreting data → (6) Revisiting model.

</details>
