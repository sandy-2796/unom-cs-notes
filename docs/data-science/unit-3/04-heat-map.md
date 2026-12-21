---
sidebar_position: 4
title: "Heat Map"
description: "Heat map definition, CUES color language (HUE, Saturation, Luminance), working concept, 6 advantages/applications, and 3 types of heat maps (Grid, Clustered, Spatial)."
---

# Heat Map <span className="badge-10m">10 MARKS</span>

## CUES (Color Language) <span className="badge-2m">2 MARKS</span>

- It is an **open-source engine color language** used for providing graphical elements like colors.
- The various color formats are:
  - **i) HUE format:** Primary & secondary (`Red + Blue + Yellow` → `Orange + Green + Purple`).
  - **ii) Saturation format:** `Bright red`, `rich red`, `pinkish`, `grayish red`.
  - **iii) Luminance format:** It is the color combination of **white & gray**.

---

## Working Concept <span className="badge-5m">5 MARKS</span>

A heat map is used to:
- **i)** find the **intensity** of the variable
- **ii)** **visualize** the pattern
- **iii)** **identify** the variance
- **iv)** find **anomalies**

The above set is described by using **"Graph plots" in 2D forms**.

---

## Advantages of Using Heat Map <span className="badge-10m">10 MARKS</span>

1. Used in **Business Analysis (`BA`)**
2. Used in **Website**
3. Used in **Molecular Biology**
4. Used in **Geo-Visualization**
5. Used in **Marketing and Sales**
6. Used in **Exploratory Data Analysis (`EDA`)**

### 1) Used in Business Analysis (`BA`)

- To display business values, heat map uses the **"CUES"** concept.
- The various analyses of business are:
  - **i)** Current trend
  - **ii)** Performance
  - **iii)** Scope of improvement
  - **iv)** Customer reviews
  - **v)** Market area risk
  - **vi)** Business workflow

### 2) Used in Website

- It also uses the **CUES** concept to display the details.
- The various website values are:
  - **i)** Website background
  - **ii)** Data of visitor
  - **iii)** Owner of the site
  - **iv)** Marketers of website
  - **v)** Performance section

### 3) Used in Molecular Biology

- It uses the **Luminance color concept** to display:
  - **Patterns of molecule**
  - **Patterns of DNA**
  - **Patterns of RNA**

### 4) Used in Geo-Visualization

- Instead of CUES, this concept provides **"CHARTS"** to display the various geographical areas.
- **Example:** Google Map display.
- The various Google Map structures are:
  1. **Nature**
  2. **Satellite**
  3. **Hybrid**

### 5) Used in Marketing and Sales

- It is displayed by the **"CUES"** technique.
- The details of marketing displayed by a heat map are:
  - **i)** Under-served market
  - **ii)** Customer residence
  - **iii)** Sales trend
  - **iv)** Product lineups
  - **v)** Customer segment

### 6) Used in Exploratory Data Analysis (`EDA`)

- It also uses the **"CHART"** concept.
- The values displayed are **"Task of model — data set fillups"**.

---

## Types of Heat Map <span className="badge-5m">5 MARKS</span>

```mermaid
flowchart TD
    Root["Types of Heat Map"] --> T1["(i) Grid Heat Map (Rows x Columns)"]
    Root --> T2["(ii) Clustered Heat Map (Data & Features)"]
    Root --> T3["(iii) Spatial Heat Map (Position in Space)"]
```

### i) Grid Heat Map

The matrix form of **($\text{Rows} \times \text{Columns}$)** with magnitudes is known as a **Grid Heat Map**.

**Example:** $5 \times 5$ Grid:

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 260 220" width="260" height="220" role="img" aria-label="5x5 Grid Heat Map" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <text x="130" y="22" textAnchor="middle" fontSize="12" fill="var(--ifm-font-color-base)" fontWeight="700">5 × 5 Grid Heat Map</text>
    <g transform="translate(35,34)">
      <rect x="0" y="0" width="38" height="32" fill="#0ea5e9" fillOpacity="0.22" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="38" y="0" width="38" height="32" fill="#0ea5e9" fillOpacity="0.55" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="76" y="0" width="38" height="32" fill="#0ea5e9" fillOpacity="0.80" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="114" y="0" width="38" height="32" fill="#0ea5e9" fillOpacity="0.35" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="152" y="0" width="38" height="32" fill="#0ea5e9" fillOpacity="0.65" stroke="var(--ifm-color-emphasis-300)" />

      <rect x="0" y="32" width="38" height="32" fill="#0ea5e9" fillOpacity="0.45" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="38" y="32" width="38" height="32" fill="#0ea5e9" fillOpacity="0.90" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="76" y="32" width="38" height="32" fill="#0ea5e9" fillOpacity="0.30" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="114" y="32" width="38" height="32" fill="#0ea5e9" fillOpacity="0.72" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="152" y="32" width="38" height="32" fill="#0ea5e9" fillOpacity="0.20" stroke="var(--ifm-color-emphasis-300)" />

      <rect x="0" y="64" width="38" height="32" fill="#0ea5e9" fillOpacity="0.70" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="38" y="64" width="38" height="32" fill="#0ea5e9" fillOpacity="0.25" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="76" y="64" width="38" height="32" fill="#0ea5e9" fillOpacity="0.95" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="114" y="64" width="38" height="32" fill="#0ea5e9" fillOpacity="0.50" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="152" y="64" width="38" height="32" fill="#0ea5e9" fillOpacity="0.82" stroke="var(--ifm-color-emphasis-300)" />

      <rect x="0" y="96" width="38" height="32" fill="#0ea5e9" fillOpacity="0.30" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="38" y="96" width="38" height="32" fill="#0ea5e9" fillOpacity="0.60" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="76" y="96" width="38" height="32" fill="#0ea5e9" fillOpacity="0.40" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="114" y="96" width="38" height="32" fill="#0ea5e9" fillOpacity="0.88" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="152" y="96" width="38" height="32" fill="#0ea5e9" fillOpacity="0.45" stroke="var(--ifm-color-emphasis-300)" />

      <rect x="0" y="128" width="38" height="32" fill="#0ea5e9" fillOpacity="0.85" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="38" y="128" width="38" height="32" fill="#0ea5e9" fillOpacity="0.38" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="76" y="128" width="38" height="32" fill="#0ea5e9" fillOpacity="0.62" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="114" y="128" width="38" height="32" fill="#0ea5e9" fillOpacity="0.22" stroke="var(--ifm-color-emphasis-300)" />
      <rect x="152" y="128" width="38" height="32" fill="#0ea5e9" fillOpacity="0.75" stroke="var(--ifm-color-emphasis-300)" />
    </g>
  </svg>
</div>

### ii) Clustered Heat Map

- It is used to build the association between **Data & Features**.
- Similar features are displayed in the **same color**.

### iii) Spatial Heat Map

- It shows the **position of data in space** (fixed typo `"Spartial"` → `"Spatial"`).
- **Example:** Google Map.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **CUES Color Language:** Uses **HUE** (primary/secondary colors), **Saturation** (bright to grayish), and **Luminance** (white & gray) to encode data visually.
- **Working Concept:** Finds variable **intensity**, visualizes **patterns**, identifies **variance**, and detects **anomalies** in 2D graph plots.
- **6 Applications:** Business Analysis (`BA`), Website analytics, Molecular Biology (molecule/DNA/RNA patterns), Geo-Visualization (Google Map: Nature, Satellite, Hybrid), Marketing & Sales, and Exploratory Data Analysis (`EDA`).
- **3 Types:** **Grid Heat Map** ($\text{Rows} \times \text{Columns}$ matrix), **Clustered Heat Map** (groups similar features in same color), and **Spatial Heat Map** (shows position in space).

</details>
