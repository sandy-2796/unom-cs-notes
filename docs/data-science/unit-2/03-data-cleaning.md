---
sidebar_position: 3
title: "Data Cleaning"
description: "Data cleaning definition, goal, process steps (including standardized mining, validating accuracy, scrubbing duplicates, researching data, communicating with the team), and data cleaning tools."
---

# Topic 3: Data Cleaning <span className="badge-10m">10 MARKS</span> <span className="badge-5m">5 MARKS</span>

## Definition <span className="badge-2m">2 MARKS</span>

Data cleaning is the process of **identifying and correcting (or removing)** **corrupt, inaccurate, incomplete, irrelevant, or duplicate** records from a dataset.

## Goal

To produce **complete, accurate, and reliable data** for business decision making and machine learning models.

---

## Process Steps in Data Cleaning <span className="badge-10m">10 MARKS</span>

```mermaid
flowchart TD
    C1["1. Identify & Remove Errors / Missing Data"] --> C2["2. Standardized Mining Process"]
    C2 --> C3["3. Validate Data Accuracy"]
    C3 --> C4["4. Scrub for Duplicate Data"]
    C4 --> C5["5. Research on Data"]
    C5 --> C6["6. Communicate with the Team"]
```

### 1. Identify & Remove Errors / Missing Data

- Identify wrong, inaccurate, incomplete, or duplicate observations and fix or remove them before analysis.

### 2. Standardized Mining Process

- It is used to **reduce the chance of duplicate values**.

### 3. Validate Data Accuracy

- It is to **examine the data for corruption correction**.

### 4. Scrub for Duplicate Data

- It is used to **avoid analyzing and investing** by **attempting the same data frequently**.

### 5. Research on Data

- It is used to provide:
  - **Standard** third-party source for capturing DB
  - **Validated** third-party source for capturing DB
- This helps to get data with:
  - **Complete** data for business decision making
  - **Accurate** data for business decision making
  - **Reliable** data for business decision making

### 6. Communicate with the Team

- It helps to assist in **"developing and strengthening"** the **client**
- And **send** more target data to the **customer**.

---

## Tools for Data Cleaning <span className="badge-5m">5 MARKS</span>

There are **more than 50 tools** available for data cleaning. Some of the tools are:
- **Darker**
- **Data Ladder**
- **Data Cleaner**
- **Clouding**
- **IBM InfoSphere**

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Definition:** Identifying and correcting/removing corrupt, inaccurate, incomplete, irrelevant, or duplicate records from a dataset.
- **Standardized Mining & Validation:** Standardizing mining reduces the chance of duplicate values; validating accuracy examines data for corruption correction.
- **Scrub for Duplicates:** Avoids analyzing and investing time by repeatedly processing the same data.
- **Research on Data:** Uses standard, validated third-party sources to obtain **complete, accurate, and reliable** data for business decision making.
- **Communicate & Tools:** Strengthens the client relationship to send better target data to customers; common tools include **Data Ladder, Data Cleaner, IBM InfoSphere**, etc. (over 50 tools available).

</details>
