---
sidebar_position: 2
title: "OSI Model: 7 Layers Reference Table"
description: "Quick-reference table covering all 7 layers of the OSI model with functions, example protocols, and Protocol Data Units (PDUs)."
---

# OSI Model: 7 Layers Reference Table <span className="badge-10m">10 MARKS</span>

## 7 Layers Overview

| Layer | Description / Function | Example Protocols | Data Unit (PDU) |
| :--- | :--- | :--- | :--- |
| **7. Application** | Network process to application | `HTTP`, `FTP`, `SSH`, `DNS`, `Telnet`, etc. | `Data / Message` |
| **6. Presentation** | Data representation, encryption, and compression | `MIME`, `MPEG`, `JPEG`, `IMAP`, `TLS/SSL` | `Data` |
| **5. Session** | Interhost communication; session establishment, management, and termination | `Sockets`, `Winsock`, `APIs` | `Data` |
| **4. Transport** | End-to-end connectivity and reliability | `TCP`, `UDP` | `Segment (TCP) / Datagram (UDP)` |
| **3. Network** | Logical addressing (IP) and path determination (routing) | `IPv4`, `IPv6`, `ICMP`, `IPsec`, `IGMP`, `OSPF`, etc. | `Packet` |
| **2. Data Link** | Physical addressing (MAC) and node-to-node frame transfer | `802.3 Ethernet`, `802.11 Wireless`, `ARP`, `HDLC`, etc. | `Frame` |
| **1. Physical** | Media, signals, and binary transmission (physical connection between network devices) | `100Base-FX`, `1000Base-LX`, `RS-232`, `DSL`, etc. | `Bits` |

## Stack Order (Top to Bottom)

```mermaid
flowchart TB
    L7["7. Application (Data / Message)"] --> L6["6. Presentation (Data)"]
    L6 --> L5["5. Session (Data)"]
    L5 --> L4["4. Transport (Segment / Datagram)"]
    L4 --> L3["3. Network (Packet)"]
    L3 --> L2["2. Data Link (Frame)"]
    L2 --> L1["1. Physical (Bits)"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Top 3 Layers (Host / Software):** **7. Application** (user/network processes), **6. Presentation** (translation, encryption, compression), and **5. Session** (session setup, maintenance, teardown) all operate on **Data**.
- **Layer 4 (Transport):** Provides end-to-end connectivity and reliability using `TCP` (**Segment**) or `UDP` (**Datagram**).
- **Layer 3 (Network):** Handles logical addressing (`IPv4`/`IPv6`) and routing with **Packets**.
- **Layer 2 (Data Link):** Handles physical addressing (`MAC`) and node-to-node delivery with **Frames** (`802.3 Ethernet`, `802.11 Wireless`, `ARP`).
- **Layer 1 (Physical):** Manages media, signals, and raw binary transmission as **Bits** (`100Base-FX`, `1000Base-LX`, `RS-232`, `DSL`).

</details>
