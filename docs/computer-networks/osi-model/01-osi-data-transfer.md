---
sidebar_position: 1
title: "Data Transfer in OSI Layer (Encapsulation & Decapsulation)"
description: "Step-by-step data transfer through the 7 OSI layers showing sender encapsulation and receiver decapsulation for a Facebook browser message."
---

# Data Transfer in OSI Layer (Encapsulation & Decapsulation) <span className="badge-10m">10 MARKS</span>

## Scenario

**Sending a Facebook message to a friend through the browser** (`http://facebook.com` — `"Hey! How are you?"`).

- **Encapsulation Process (Sender):** As the message travels **down** the OSI stack (Layer 7 → Layer 1), each layer adds its protocol header/control information before converting the frame into raw bits for signal transmission.
- **Decapsulation Process (Receiver):** As the bits arrive at the destination, the data travels **up** the OSI stack (Layer 1 → Layer 7), where each layer strips its corresponding header until the original message is displayed in the receiver's browser.

## Encapsulation & Decapsulation Diagram

<div className="osi-diagram-scroll">
  <div className="osi-diagram" role="img" aria-label="OSI Model Encapsulation and Decapsulation Diagram">

    <div className="osi-header-row">
      <div className="osi-browser-card">
        <div className="osi-browser-bar">http://facebook.com</div>
        <div className="osi-browser-body">
          <div className="osi-browser-msg">"Hey! How are you?"</div>
          <div className="osi-browser-sub">Sending a Facebook message to a friend through the browser</div>
          <div className="osi-browser-tags">
            <span className="osi-mini-tag">Data-message</span>
            <span className="osi-mini-tag">Message / Data Transmission form</span>
            <span className="osi-mini-tag">HTTP Transmission done by</span>
          </div>
        </div>
      </div>
      <div className="osi-header-center">
        <span>Data Transfer in OSI Layer</span>
      </div>
      <div className="osi-browser-card">
        <div className="osi-browser-bar">facebook</div>
        <div className="osi-browser-body">
          <div className="osi-browser-msg">"Hey! How are you?"</div>
          <div className="osi-browser-sub">"What's up?" — Received in Browser</div>
          <div className="osi-browser-tags">
            <span className="osi-mini-tag">Data Transmission form</span>
          </div>
        </div>
      </div>
    </div>

    <div className="osi-columns-header">
      <div className="osi-col-title">↓ Encapsulation Process (Sender)</div>
      <div className="osi-mid-label">OSI Layer</div>
      <div className="osi-col-title">↑ Decapsulation Process (Receiver)</div>
    </div>

    <div className="osi-input-banner">
      <div className="osi-input-box">Data: "Hey! How are you?"</div>
      <div className="osi-mid-label">Browser Input / Output</div>
      <div className="osi-input-box">Output: "Hey! How are you?"</div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">7. Application Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Processed application</span> • <span>Data-message</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Application</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Data</span>
          </div>
        </div>
        <div className="osi-layer-name">7. Application Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">6. Presentation Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>HTML</span> • <span>Data Representation</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Presentation</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Data</span>
          </div>
        </div>
        <div className="osi-layer-name">6. Presentation Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">5. Session Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>APIs</span> • <span>Session Establishment</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Session</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Data</span>
          </div>
        </div>
        <div className="osi-layer-name">5. Session Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">4. Transport Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Segments</span> • <span>TCP</span> • <span>End-to-End Connection</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Transport</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Segments</span>
          </div>
        </div>
        <div className="osi-layer-name">4. Transport Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">3. Network Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-ip">IP</span>
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Packets</span> • <span>IPv4</span> • <span>Logical address</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Network</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-ip">IP</span>
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Packets</span>
          </div>
        </div>
        <div className="osi-layer-name">3. Network Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">2. Data Link Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-mac">MAC</span>
            <span className="osi-pdu-seg hdr-ip">IP</span>
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Frames</span> • <span>Ethernet</span> • <span>Physical address</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Data Link</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg hdr-mac">MAC</span>
            <span className="osi-pdu-seg hdr-ip">IP</span>
            <span className="osi-pdu-seg hdr-tcp">TCP</span>
            <span className="osi-pdu-seg hdr-http">HTTP</span>
            <span className="osi-pdu-seg data">Data</span>
          </div>
          <div className="osi-side-notes">
            <span>Frames</span>
          </div>
        </div>
        <div className="osi-layer-name">2. Data Link Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-stack-row">
      <div className="osi-layer-card">
        <div className="osi-flow-arrow">↓</div>
        <div className="osi-layer-name">1. Physical Layer</div>
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">10100110101...</span>
          </div>
          <div className="osi-side-notes">
            <span>Bits</span> • <span>RS-232</span>
          </div>
        </div>
      </div>
      <div className="osi-mid-label">Physical</div>
      <div className="osi-layer-card receiver">
        <div className="osi-pdu-wrap">
          <div className="osi-pdu-bar">
            <span className="osi-pdu-seg data">bits</span>
          </div>
          <div className="osi-side-notes">
            <span>11000110101...</span>
          </div>
        </div>
        <div className="osi-layer-name">1. Physical Layer</div>
        <div className="osi-flow-arrow">↑</div>
      </div>
    </div>

    <div className="osi-bridge">
      <span>Sender Physical (Bits)</span>
      <span className="osi-bridge-line"></span>
      <span className="osi-bridge-label">Signal Transmission: 11000110101... (bits → bits)</span>
      <span className="osi-bridge-line"></span>
      <span>Receiver Physical (Bits)</span>
    </div>

  </div>
</div>

## Layer-by-Layer Flow Summary

| Stage | Layer | PDU / Data Format | Key Labels from Diagram |
| :--- | :--- | :--- | :--- |
| **Sender (Top → Bottom)** | 7. Application Layer | `[ HTTP \| Data ]` | Processed application, Data-message, HTTP |
| | 6. Presentation Layer | `[ Data ]` | HTML, Data Representation |
| | 5. Session Layer | `[ Data ]` | APIs, Session Establishment |
| | 4. Transport Layer | `[ TCP \| HTTP \| Data ]` | Segments, TCP, End-to-End Connection |
| | 3. Network Layer | `[ IP \| TCP \| HTTP \| Data ]` | Packets, IPv4, Logical address |
| | 2. Data Link Layer | `[ MAC \| IP \| TCP \| HTTP \| Data ]` | Frames, Ethernet, Physical address |
| | 1. Physical Layer | `[ 10100110101... ]` | Bits, RS-232 |
| **Bridge** | Medium | `11000110101...` | Signal Transmission (`bits → bits`) |
| **Receiver (Bottom → Top)** | 1. Physical → 7. Application | Bits → Frames → Packets → Segments → Data → `[ HTTP \| Data ]` | Displayed in Receiver Browser (`"Hey! How are you?"`) |

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Encapsulation (Sender):** Moves **top-to-bottom** (Layer 7 → Layer 1), adding protocol headers at each stage: `[ HTTP | Data ]` → `[ TCP | HTTP | Data ]` → `[ IP | TCP | HTTP | Data ]` → `[ MAC | IP | TCP | HTTP | Data ]` → `10100110101...` (Bits).
- **Decapsulation (Receiver):** Moves **bottom-to-top** (Layer 1 → Layer 7), stripping headers in reverse order until the receiver browser displays `"Hey! How are you?"`.
- **PDU Sequence:** **Data / Message** (Layers 7–5) → **Segments** (Layer 4) → **Packets** (Layer 3) → **Frames** (Layer 2) → **Bits** (Layer 1).
- **Addressing:** **Network Layer** handles logical addressing (`IPv4`), while **Data Link Layer** handles physical addressing (`MAC` / Ethernet).
- **Physical Bridge:** Signal transmission moves raw binary bits (`11000110101...`) from Sender Physical Layer to Receiver Physical Layer.

</details>
