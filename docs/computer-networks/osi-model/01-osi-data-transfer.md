---
sidebar_position: 1
title: "Data Transfer in OSI Layer (Encapsulation & Decapsulation)"
description: "Step-by-step data transfer through the 7 OSI layers showing sender encapsulation and receiver decapsulation for a Facebook browser message."
---

# Data Transfer in OSI Layer (Encapsulation & Decapsulation) <span className="badge-10m">10 MARKS</span>

## Scenario

Sending a Facebook message (**"Hey! How are you?"**) to a friend through the browser (`http://facebook.com`).

- **Encapsulation (Sender):** As the message travels **down** the OSI stack from the Application Layer to the Physical Layer, each layer wraps the data with its own control header (and trailer at the Data Link Layer) before transmitting it as bits.
- **Decapsulation (Receiver):** As the bits arrive at the destination, the message travels **up** the OSI stack from the Physical Layer to the Application Layer, where each layer strips off its corresponding header until the original message appears in the receiver's browser.

## Encapsulation & Decapsulation Diagram

```mermaid
flowchart TB
    subgraph Sender["Encapsulation Process (Sender)"]
        direction TB
        S_Browser["Browser: http://facebook.com — #quot;Hey! How are you?#quot;"]
        S7["Application Layer: Data: Hey! How are you? | HTTP | Processed Application (Data / Message)"]
        S6["Presentation Layer: Data + HTTP | HTML / Data Representation"]
        S5["Session Layer: Data + HTTP | APIs / Session Establishment"]
        S4["Transport Layer: TCP | HTTP | Data (Segments — End-to-End Connection)"]
        S3["Network Layer: IP | TCP | HTTP | Data (Packets — Logical Address: IPv4)"]
        S2["Data Link Layer: MAC | IP | TCP | HTTP | Data (Frames — Physical Address: Ethernet)"]
        S1["Physical Layer: 10100110101... (Bits — RS-232 / Signal Transmission)"]

        S_Browser --> S7
        S7 --> S6
        S6 --> S5
        S5 --> S4
        S4 --> S3
        S3 --> S2
        S2 --> S1
    end

    Signal(["Signal Transmission: 10100110101... (Bits)"])

    subgraph Receiver["Decapsulation Process (Receiver)"]
        direction BT
        R1["Physical Layer (Bits)"]
        R2["Data Link Layer (Frames: MAC | IP | TCP | HTTP | Data)"]
        R3["Network Layer (Packets: IP | TCP | HTTP | Data)"]
        R4["Transport Layer (Segments: TCP | HTTP | Data)"]
        R5["Session Layer"]
        R6["Presentation Layer"]
        R7["Application Layer (HTTP | Data)"]
        R_Browser["Browser Output: #quot;Hey! How are you?#quot;"]

        R1 --> R2
        R2 --> R3
        R3 --> R4
        R4 --> R5
        R5 --> R6
        R6 --> R7
        R7 --> R_Browser
    end

    S1 --> Signal
    Signal --> R1
```

## Layer-by-Layer Flow Summary

| Stage | Layer | Data Unit (PDU) | Key Addition / Action |
| :--- | :--- | :--- | :--- |
| **Sender (Top → Bottom)** | Application | Data / Message | Adds `HTTP` header (`"Hey! How are you?"`) |
| | Presentation | Data | Handles `HTML` / data representation & formatting |
| | Session | Data | Manages session establishment via APIs |
| | Transport | Segment | Adds `TCP` header (end-to-end connection) |
| | Network | Packet | Adds `IP` header (logical address: `IPv4` / `IPv6`) |
| | Data Link | Frame | Adds `MAC` header (physical address: Ethernet) |
| | Physical | Bits | Converts frames into bit stream (`10100110101...`) for signal transmission |
| **Receiver (Bottom → Top)** | Physical → Application | Bits → Data | Removes each header in reverse order until the browser displays `"Hey! How are you?"` |

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Encapsulation (Sender):** Moves **top-to-bottom** (Layer 7 → Layer 1), adding headers at each layer: `Data` → `HTTP | Data` → `TCP | HTTP | Data` → `IP | TCP | HTTP | Data` → `MAC | IP | TCP | HTTP | Data` → `Bits`.
- **Decapsulation (Receiver):** Moves **bottom-to-top** (Layer 1 → Layer 7), removing each corresponding header in reverse order until the message reaches the application.
- **PDU Progression:** **Data / Message** (Application, Presentation, Session) → **Segment** (Transport) → **Packet** (Network) → **Frame** (Data Link) → **Bits** (Physical).
- **Addressing:** **Network Layer** uses logical addressing (`IPv4`/`IPv6`), while **Data Link Layer** uses physical addressing (`MAC` / Ethernet).
- **Transmission Medium:** Only the **Physical Layer** transmits raw signals (`10100110101...` bits) across the network medium between sender and receiver.

</details>
