---
sidebar_position: 1
title: "Introduction to Data Science & Life Cycle"
description: "Formula, theoretical and practical definitions (CPA-CM), logic, data sources, and the 5 stages of the Data Science Life Cycle."
---

# Topic 1: Introduction to Data Science <span className="badge-10m">10 MARKS</span>

**Contents:**
1. Formula
2. Definition
   - i) Theoretical
   - ii) Practical
3. Logic
4. Source
5. Life Cycle

---

## 1. Formula <span className="badge-2m">2 MARKS</span>

$$\text{Data Science} = \text{Data} + \text{Science}$$

```mermaid
flowchart TD
    DS["Data Science = Data + Science"] --> D["Data"]
    DS --> S["Science"]
    D --> D1["Insights in Data"]
    S --> S1["Scientific methods used for processing"]
```

---

## 2. Definition <span className="badge-5m">5 MARKS</span>

### i) Theoretical Definition

Data Science (DS) is the **domain** of study that:
- **deals** with a vast volume of data
- **using** **modern Tools & Techniques**

to **find** the following:
1. **Patterns**
2. **Derives meaningful information**
3. **Business Decision Making**

### ii) Practical Definition (`CPA-CM`)

Data Science is **about**:
1. **Capture** — extraction
2. **Process** — preparation
3. **Analyze** — analysis
4. **Communicate** — visualization
5. **Maintain** — maintenance of **information**

---

## 3. Logic <span className="badge-2m">2 MARKS</span>

```mermaid
flowchart TD
    DS["Data Science (DS)"] --> Use["(i) Use"]
    Use --> ML["COMPLEX MACHINE LEARNING ALGORITHMS"]
    ML --> Build["(ii) To build"]
    DS --> Build
    Build --> PM["PREDICTIVE MODELS"]
```

---

## 4. Source of Data <span className="badge-2m">2 MARKS</span>

Data Science analyzes data:
- **i)** from different **sources**
- **ii)** presented in various **formats**

---

## 5. Data Science Life Cycle <span className="badge-10m">10 MARKS</span>

It consists of **5 stages**, each with its own task.

```mermaid
flowchart TD
    S1["Stage 1: CAPTURE"] --> S2["Stage 2: PROCESS"]
    S2 --> S3["Stage 3: ANALYZE"]
    S3 --> S4["Stage 4: COMMUNICATE"]
    S4 --> S5["Stage 5: MAINTAIN"]
```

The various stages are:
1. Stage 1: Capture
2. Stage 2: Process
3. Stage 3: Analyze
4. Stage 4: Communicate
5. Stage 5: Maintain

---

### Stage 1: Capture

- **Definition:** This stage gathers raw **structured & unstructured data**.
- **Steps involved (`AESE`):**
  - i) Data Acquisition
  - ii) Data Entry
  - iii) Signal Reception
  - iv) Data Extraction

---

### Stage 2: Process

- **Definition:** This stage **takes** prepared data → **Examines** its:
  - Patterns
  - Ranges
  - Biases (error)
  → to determine → **Predictive Analysis**.

```mermaid
flowchart LR
    T["Takes prepared data"] --> E["Examine its: Patterns / Ranges / Biases (error)"]
    E --> D["To determine: Predictive Analysis"]
```

- **Steps involved:**
  - i) Data Mining
  - ii) Clustering
  - iii) Classification
  - iv) Data Modeling
  - v) Data Summarization

---

### Stage 3: Analyze

- **Definition:** It is used to **perform** various analyses on the data.
- **Steps involved:**
  - i) Exploratory
  - ii) Confirmatory
  - iii) Predictive Analysis
  - iv) Regression
  - v) Text Mining
  - vi) Qualitative Analysis

---

### Stage 4: Communicate

- **Definition:** In this step, the analyst **prepares** "a readable form of **data**" →
  1. Charts
  2. Graphs
  3. Reports
- **Steps involved:**
  - i) Data Reporting
  - ii) Data Visualization
  - iii) Business Intelligence
  - iv) Decision Making

---

### Stage 5: Maintain

- **Definition:** This stage **covers** taking raw data and putting the data in a form that is **usable**.
- **Steps involved:**
  - i) Data Warehousing
  - ii) Data Cleaning
  - iii) Data Staging
  - iv) Data Processing
  - v) Data Architecture

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Formula:** $\text{Data Science} = \text{Data} + \text{Science}$ (insights in data + scientific methods used for processing).
- **Theoretical Definition:** Domain dealing with vast volumes of data using modern tools & techniques to find patterns, derive meaningful information, and support business decision making.
- **Practical Definition (`CPA-CM`):** **Capture** (extraction), **Process** (preparation), **Analyze** (analysis), **Communicate** (visualization), and **Maintain** (maintenance of information).
- **Logic:** Uses complex machine learning algorithms to build **predictive models** from multi-source, multi-format data.
- **5 Life Cycle Stages:** Capture (`AESE`: Acquisition, Entry, Signal Reception, Extraction) → Process (Mining, Clustering, Classification, Modeling, Summarization) → Analyze (Exploratory, Confirmatory, Predictive, Regression, Text Mining, Qualitative) → Communicate (Charts/Graphs/Reports, BI, Decision Making) → Maintain (Warehousing, Cleaning, Staging).

</details>
