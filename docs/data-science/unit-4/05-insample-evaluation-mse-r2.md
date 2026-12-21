---
sidebar_position: 5
title: "Measures for In-Sample Evaluation (MSE, RMSE & R²)"
description: "Evaluation metrics for regression models: Mean Squared Error (MSE), Root Mean Squared Error (RMSE), Residual definition, and Coefficient of Determination (R²)."
---

# Measures for In-Sample Evaluation <span className="badge-10m">10 MARKS</span>

In-sample evaluation measures how well a trained regression model fits the data it was trained on. The three primary measures are:
1. **Mean Squared Error (`MSE`)**
2. **Root Mean Squared Error (`RMSE`)**
3. **Coefficient of Determination ($R^2$)**

---

## 1. Mean Squared Error (`MSE`) <span className="badge-5m">5 MARKS</span>

- Measures the **average squared difference** between the **observed (actual) values** ($y_i$) and the **predicted values** ($\hat{y}_i$).
- Squaring the errors removes negative signs and penalizes larger errors more heavily.

$$\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$

Where:
- $n$ = total number of observations
- $y_i$ = actual value
- $\hat{y}_i$ = predicted value

- **Interpretation:** A **smaller MSE** indicates a **better fit** between predicted and actual values.

---

## 2. Root Mean Squared Error (`RMSE`) <span className="badge-5m">5 MARKS</span>

- Defined as the **square root of MSE**.
- Expresses the average prediction error in the **same unit** as the target variable ($y$).

$$\text{RMSE} = \sqrt{\text{MSE}} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2}$$

---

## 3. Residual (Deduplicated Definition) <span className="badge-2m">2 MARKS</span>

The **vertical distance** between the **observed** and **predicted** value in the **regression line**:

$$\text{Residual } (\varepsilon) = y - y'$$

*(Note: Repeated copies of this definition in the handwritten notebook have been consolidated here.)*

---

## 4. Coefficient of Determination ($R^2$) <span className="badge-10m">10 MARKS</span>

$R^2$ (R-squared) measures how closely the data fits the regression line — i.e., the proportion of variance in the dependent variable explained by the model.

### Formula

$$R^2 = 1 - \frac{SS_{\text{residual}}}{SS_{\text{total}}} = 1 - \frac{\sum_{i=1}^{n}(y_i - \hat{y}_i)^2}{\sum_{i=1}^{n}(y_i - \bar{y})^2}$$

Where:
- $SS_{\text{residual}} = \sum_{i=1}^{n}(y_i - \hat{y}_i)^2$
- $SS_{\text{total}} = \sum_{i=1}^{n}(y_i - \bar{y})^2$
- $y_i$ = **actual value**
- $\hat{y}_i$ = **predicted value**
- $\bar{y}$ = **mean value**

### Diagram Interpretation (House Price Example)

<div style={{overflowX: 'auto', margin: '1rem 0'}}>
  <svg viewBox="0 0 380 215" width="380" height="215" role="img" aria-label="R-squared Mean Line vs Residuals Schematic" style={{maxWidth: '100%', height: 'auto', display: 'block', background: 'var(--ifm-background-surface-color)', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '10px'}}>
    <line x1="45" y1="20" x2="45" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="185" x2="345" y2="185" stroke="var(--ifm-font-color-base)" strokeWidth="2" />
    <line x1="45" y1="105" x2="340" y2="105" stroke="var(--ifm-color-primary)" strokeWidth="2" strokeDasharray="6,4" />
    <text x="275" y="96" fontSize="10" fill="var(--ifm-color-primary)" fontWeight="700">Mean of house price (ȳ)</text>
    <line x1="90" y1="105" x2="90" y2="152" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="90" cy="152" r="3.5" fill="#ef4444" />
    <line x1="150" y1="105" x2="150" y2="55" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="150" cy="55" r="3.5" fill="#ef4444" />
    <line x1="210" y1="105" x2="210" y2="132" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="210" cy="132" r="3.5" fill="#ef4444" />
    <line x1="265" y1="105" x2="265" y2="42" stroke="#ef4444" strokeWidth="1.8" />
    <circle cx="265" cy="42" r="3.5" fill="#ef4444" />
    <text x="195" y="205" textAnchor="middle" fontSize="10.5" fill="var(--ifm-font-color-base)" fontWeight="600">High &amp; low points represent residuals of house price</text>
  </svg>
</div>

- In the diagram above, the **horizontal line** represents the **"mean of house price"** ($\bar{y}$).
- The **high and low values** represent the **residuals of house price**.
- **$R^2$ close to `1`** → model explains most of the variance (good fit).
- **$R^2$ close to `0`** → model does not explain variance better than predicting the mean.

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **MSE:** Average squared error $\frac{1}{n}\sum(y_i - \hat{y}_i)^2$; smaller MSE means a better fit.
- **RMSE:** Square root of MSE ($\sqrt{\text{MSE}}$), expressed in the same unit as the target variable.
- **Residual ($\varepsilon$):** Vertical distance between observed and predicted values: $\varepsilon = y - y'$.
- **$R^2$ Formula:** $R^2 = 1 - \frac{SS_{\text{residual}}}{SS_{\text{total}}} = 1 - \frac{\sum(y_i - \hat{y}_i)^2}{\sum(y_i - \bar{y})^2}$, where values closer to `1` indicate a better fit.

</details>
