---
sidebar_position: 4
title: "Stages in a Data Science Project"
description: "Reasons for structured project stages and the 5 stages of a Data Science project: Defining a Problem, Data Processing, Data Modelling, Data Evaluation, and Data Deployment."
---

# Topic 4: Stages in a Data Science Project <span className="badge-10m">10 MARKS</span>

## i) Reason for Data Science Project Stages

### Reason 1

Data Science **workflow** tends to happen in a **"WIDE RANGE OF DOMAINS"**, such as:
1. Geography
2. Medical
3. Financial
4. Biological
5. Business

### Reason 2

Data Science **takes** different **"challenges"** and **focuses** on different **"data sets"**.

For the above reasons, Data Science projects go through **5 key stages**.

---

## ii) Stages in DS

1. **Stage 1:** Defining a **PROBLEM**
2. **Stage 2:** Data **PROCESSING**
3. **Stage 3:** Data **MODELLING**
4. **Stage 4:** Data **EVALUATION**
5. **Stage 5:** Data **DEPLOYMENT**

---

## iii) Structure of DS

```mermaid
flowchart TD
    S1["1. Defining a Problem (ID — Identify & Define)"] --> S2["2. Data Processing (FC — Perform)"]
    S2 --> S3["3. Data Modelling (S — Method)"]
    S3 --> S4["4. Data Evaluation (Process — Accuracy / Reliability)"]
    S4 --> S5["5. Data Deployment (DP — Production)"]
    S4 -.->|"Refine method"| S3
    S4 -.->|"Reprocess data"| S2
    S4 -.->|"Re-evaluate goal"| S1
    S5 -.->|"Live feedback"| S1
    S5 -.->|"Retrain"| S2
```

---

## Stage 1: Defining a Problem

- It is the **first stage** of a Data Science project.
- It is used to **"identify and define"** a **problem** to be **solved**.
- **Reason:** Defining a problem **helps** to **tackle** different problems.
- **Defining includes:**
  - → what **method** to use
    - **Methods:**
      - Classification
      - Regression
      - Clustering
  - → what **success measures** are used
    - `[Project — Complete (or) Incomplete]`
  - → what **challenges** are being taken
    - `[Solve problem / Tackle problem]` — Individually

---

## Stage 2: Data Processing

- It is the **second stage** in a Data Science project.
- This stage **defines**:
  - "how to measure the success"
  - "what idea of methods used"
  - "perform data processing tasks"
- It is the **longest stage** in a Data Science project.

### Variety of Tasks in Data Processing

- **Task 1:**
  - Finding **ways** → to create or capture data.
- **Task 2:**
  - Collect & Format the created data using methods like:
    - Classification
    - Regression
    - Clustering
- **Task 3:**
  - Perform **data pre-processing**.
  - It is used to remove:
    - **Outliers**
    - **Null values**

---

## Stage 3: Data Modelling

- It takes the **"least amount"** of time.
- It **depends on:**
  - → **what** the **problem** is
  - → **how** you define **success**
  - → **how** you **process** the **data**

### Logic

- Modelling uses **"Method Selection"** logic by taking data in the problem.
- **The various methods are:**
  - **i)** Graphical Exploration
  - **ii)** Regression
  - **iii)** Classification
  - **iv)** Clustering
- **Frameworks used:**
  - **i)** `sklearn` (scikit-learn)
  - **ii)** `statsmodels`
  - **iii)** `TensorFlow`

---

## Stage 4: Data Evaluation

- This step **starts** from **Step 1: Problem Definition**.
- It **depends on:**
  - **i)** How you **process** the **data**
  - **ii)** How you **set up** the **model**
  - **iii)** How you **hold** the **data set**
  - **iv)** How you **test** data
  - **v)** To **evaluate** the model

### Result

Models are evaluated in terms of:
- **ACCURACY**
- **RELIABILITY**

---

## Stage 5: Data Deployment

- It is the **final stage**.
- After evaluation of the model with satisfied results, the model is **DEPLOYED** for **PRODUCTION**.

### Steps Involved for Deployment

- **i)** If any **"insights"** come from the model:
  - **make changes** → in **Business**
- **ii)** Outcome of change:
  - **Success** → Model Deployed
  - **Failure** → continuously receive live data $\Rightarrow$ **To make changes** until deployment succeeds.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Why 5 Stages?** Data Science operates across wide domains (Geography, Medical, Financial, Biological, Business) with diverse challenges and datasets.
- **Stage 1 — Defining a Problem:** Identifies the problem, chooses methods (Classification, Regression, Clustering), defines success measures, and isolates challenges.
- **Stage 2 — Data Processing (Longest Stage):** Captures/creates data, collects & formats it, and pre-processes to remove **outliers** and **null values**.
- **Stage 3 — Data Modelling (Least Time):** Uses "Method Selection" logic (Graphical Exploration, Regression, Classification, Clustering) with `sklearn`, `statsmodels`, or `TensorFlow`.
- **Stages 4 & 5 — Evaluation & Deployment:** Evaluates **Accuracy** and **Reliability** starting from problem definition, then deploys to **Production**—iterating on live data if business changes fail.

</details>
