---
sidebar_position: 2
title: "OSI Model: 7 Layers Reference Table"
description: "Quick-reference table covering all 7 layers of the OSI model with descriptions, functions, example protocols, and Protocol Data Units (PDUs)."
---

# OSI Model: 7 Layers Reference Table <span className="badge-10m">10 MARKS</span>

## 7 Layers Reference Table

| Layer | Description (Function) | Example Protocols | Data Unit (PDU) |
| :--- | :--- | :--- | :--- |
| **7. Application Layer** | Network process to application; provides user interface and network services directly to applications | HTTP, FTP, SSH, DNS, Telnet, etc. | Data / Message |
| **6. Presentation Layer** | Data representation, encryption, and compression | MIME, MPEG, JPEG, IMAP, TLS/SSL | Data |
| **5. Session Layer** | Interhost communication; session establishment, agreement, management, and termination | Sockets, Winsock, APIs | Data |
| **4. Transport Layer** | End-to-end connectivity, reliability, and flow/error control | TCP, UDP | Segment (TCP) / Datagram (UDP) |
| **3. Network Layer** | Logical addressing (IP) and path determination (routing) | IPv4, IPv6, ICMP, IPsec, IGMP, OSPF, etc. | Packet |
| **2. Data Link Layer** | Physical addressing (MAC) and node-to-node frame transfer between devices | 802.3 Ethernet, 802.11 Wireless, ARP, HDLC, etc. | Frame |
| **1. Physical Layer** | Media, signals, physical connection between network devices, and binary transmission | 100BASE-FX, 1000BASE-LX, RS-232, DS1/DS3, etc. | Bits |

## Stack Order (Top to Bottom)

```mermaid
flowchart TB
    L7["7. Application Layer (Data / Message)"] --> L6["6. Presentation Layer (Data)"]
    L6 --> L5["5. Session Layer (Data)"]
    L5 --> L4["4. Transport Layer (Segment / Datagram)"]
    L4 --> L3["3. Network Layer (Packet)"]
    L3 --> L2["2. Data Link Layer (Frame)"]
    L2 --> L1["1. Physical Layer (Bits)"]
```

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Top 3 Layers (Host / Software):** **7. Application Layer** (network process to application), **6. Presentation Layer** (data representation, encryption, compression), and **5. Session Layer** (session establishment, agreement, management, termination) all operate on **Data**.
- **Layer 4 (Transport Layer):** Provides end-to-end connectivity, reliability, and flow/error control using `TCP` (**Segment**) or `UDP` (**Datagram**).
- **Layer 3 (Network Layer):** Handles logical addressing (`IP`) and path determination (routing) with **Packets**.
- **Layer 2 (Data Link Layer):** Handles physical addressing (`MAC`) and node-to-node frame transfer with **Frames** (`802.3 Ethernet`, `802.11 Wireless`, `ARP`, `HDLC`).
- **Layer 1 (Physical Layer):** Manages media, signals, physical connections, and binary transmission as **Bits** (`100BASE-FX`, `1000BASE-LX`, `RS-232`, `DS1/DS3`).

</details>
