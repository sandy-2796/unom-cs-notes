---
sidebar_position: 6
title: "Data Security Issues"
description: "Data security and data privacy definitions, logic, key concepts, 7 types of data security attacks/issues, and 7 security solutions and techniques."
---

# Topic 6: Data Security Issues <span className="badge-10m">10 MARKS</span>

## 1. Definition <span className="badge-2m">2 MARKS</span>

It is the **process** of:
- **i)** **protecting** — corporate data
- **ii)** **preventing** — data loss

## 2. Logic Used (Data Security)

*(encrypt – decrypt for attack)*

- **i) Protection:** Protect data from **attack** by encrypt / decrypt.
- **ii) Malware attack:** Protect data from **harm attack**.
  - **Example:** Ransomware

## 3. Key Concept (Data Security)

**Protection from attacks.**

## 4. Data Privacy — Definition <span className="badge-2m">2 MARKS</span>

If data is **not shared** with third parties, it means the data is **private data**.

## 5. Logic Used (Data Privacy)

### 1) Access Control

- Ensure the data access is **authenticated**.
- **Authentication is done by:**
  - → Confirm Identity
  - → Allow Passwords
  - → Allow Biometrics

### 2) Data Protection

- Ensure — manage access control **only to authorized parties**.
- **It is done by:**
  - → Encrypt / decrypt
  - → Encryption key
  - → Biometrics

## 6. Key Concept (Data Privacy)

Focus on: **"keep the data confidential"**.

---

## Data Security Issues (Attacks) <span className="badge-10m">10 MARKS</span>

Data security issues are the **various attacks** that make data insecure.

```mermaid
flowchart TD
    Root["7 Data Security Issues (Attacks)"] --> A1["1. Accidental Exposure"]
    Root --> A2["2. Phishing"]
    Root --> A3["3. Social Engineering Attack"]
    Root --> A4["4. Insider Threat"]
    Root --> A5["5. Ransomware"]
    Root --> A6["6. Data Loss in Cloud"]
    Root --> A7["7. SQL Injection"]
```

### 1. Accidental Exposure

- It is a type of attack that **does not** involve a cyber attack.
- It is due to **employee error**:
  - → Employee shares data
  - → Grants access
  - → Loses data
  - → Mishandles data

**Solutions:**
- Employee Training
- Implement Data Loss Prevention (DLP)

### 2. Phishing

- It is a type of attack in which the attacker **"tricks"** the user to provide **confidential data** (sensitive information).
- **Confidential data:** Passwords, User IDs, Account details.
- **Result:** The attacker can **"use or steal"** the confidential data.

### 3. Social Engineering Attack

- It is a type of attack that involves:
  - **Sending:** Email, Text Messages
- **Result:** By clicking the link, it tricks the user into revealing confidential information (or installs malware).

### 4. Insider Threat <span className="badge-5m">5 MARKS</span>

- It is a type of attack caused by an **employee** who compromises the data.
- **Types of Insider Threats:**
  - **i) Non-malicious Insider:**
    Employees cause harm **accidentally** (by mistake).
  - **ii) Malicious Insider:**
    Employees **intentionally** cause harm to gain **personal benefit**.
  - **iii) Compromised Insider:**
    Employees are **not aware** that their account is compromised by an **external attacker**.

### 5. Ransomware

- It is a type of attack that uses **"malware"** to infect a corporate device and **encrypts data**.
- **Result:** The data is **locked**.
- To access the data, the **organization pays** the attacker to get the **decryption key**.

### 6. Data Loss in Cloud

- Cloud data loss occurs when organizations store sensitive data in cloud environments **without proper security controls**.
- Moving data to the cloud makes it harder to control and monitor.

### 7. SQL Injection

- It is a type of attack in which the attacker injects **"malicious code"** into an application's database query.
- **Result:** Allows attackers to **view, modify, or delete** sensitive data illegally.

---

## Security Solutions and Techniques <span className="badge-10m">10 MARKS</span>

To overcome the above attacks, organizations use the following security solutions and techniques:

```mermaid
flowchart TD
    Sol["7 Security Solutions & Techniques"] --> S1["1. Data Discovery"]
    Sol --> S2["2. Data Classification"]
    Sol --> S3["3. Data Masking"]
    Sol --> S4["4. Data Encryption"]
    Sol --> S5["5. Password Hygiene"]
    Sol --> S6["6. Authentication"]
    Sol --> S7["7. Authorization"]
```

### 1. Data Discovery

- It is used to **identify** where data is stored in the organization and check if it is sensitive.
- **Example:** Finding customer records across servers, laptops, and cloud drives.

### 2. Data Classification

- It is used to **tag / label** data based on its sensitivity level.
- **Examples:** Public, Internal, Confidential, Restricted.

### 3. Data Masking

- It hides the original data with modified content (e.g., `XXXX-XXXX-1234`) so sensitive data stays protected during testing or sharing.

### 4. Data Encryption

- Converts readable data (**plaintext**) into unreadable data (**ciphertext**) using an **encryption key**.
- Authorized users convert it back using a **decryption key**.

### 5. Password Hygiene

- Using strong, unique passwords (mix of uppercase, lowercase, numbers, symbols) and changing them regularly.
- Avoiding password reuse and sharing.

### 6. Authentication

- Verifies **who you are** (confirming identity using passwords, OTPs, or biometrics).

### 7. Authorization

- Determines **what you are allowed to access** after authentication (managing permissions and access levels).

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Data Security vs. Data Privacy:** **Data Security** protects corporate data from attacks and prevents data loss (encrypt/decrypt, malware protection). **Data Privacy** keeps data confidential by not sharing it with third parties (access control + data protection).
- **7 Data Security Issues (Attacks):** **Accidental Exposure** (employee error), **Phishing** (tricking users for confidential data), **Social Engineering Attack** (malicious email/SMS links), **Insider Threat** (Non-malicious, Malicious, Compromised), **Ransomware** (malware locks data for decryption key payment), **Data Loss in Cloud**, and **SQL Injection** (malicious DB code).
- **7 Security Solutions & Techniques:** **Data Discovery**, **Data Classification**, **Data Masking**, **Data Encryption** (plaintext ↔ ciphertext), **Password Hygiene**, **Authentication** (who you are), and **Authorization** (what you can access).

</details>
