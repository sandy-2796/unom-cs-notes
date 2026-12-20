---
sidebar_position: 1
title: "Data Transfer in OSI Layer (Encapsulation & Decapsulation)"
description: "Step-by-step data transfer through the 7 OSI layers showing sender encapsulation and receiver decapsulation for a Facebook browser message."
---

# Data Transfer in OSI Layer (Encapsulation & Decapsulation) <span className="badge-10m">10 MARKS</span>

## Scenario

**Sending a Facebook message to a friend through the browser** (`http://facebook.com` — `"Hey! How are you?"`).

- **Encapsulation Process (Sender):** Moves **top-to-bottom** (Layer 7 → Layer 1), wrapping the data with each layer's header before sending raw bits over the medium.
- **Decapsulation Process (Receiver):** Moves **bottom-to-top** (Layer 1 → Layer 7), stripping each header in reverse order until the original message reaches the receiver's browser.

## Encapsulation & Decapsulation Diagram

<div className="osi-diagram-scroll">
  <div className="osi-diagram" role="img" aria-label="OSI Model 5-Column Encapsulation and Decapsulation Diagram">

    <div className="osi-header-row">
      <div className="osi-browser-card sender">
        <div className="osi-browser-bar">http://facebook.com</div>
        <div className="osi-browser-body">
          <div className="osi-browser-msg">"Hey! How are you?"</div>
          <div className="osi-browser-sub">Sending a Facebook message to a friend through the browser</div>
          <div className="osi-browser-tags">
            <span className="osi-mini-tag">Message / Data Transmission form</span>
            <span className="osi-mini-tag">Data-message</span>
            <span className="osi-mini-tag">HTTP Transmission done by</span>
          </div>
        </div>
      </div>

      <div className="osi-header-center">
        <span>Data Transfer in</span>
        <span>OSI Layer</span>
      </div>

      <div className="osi-browser-card receiver">
        <div className="osi-browser-bar">facebook</div>
        <div className="osi-browser-body">
          <div className="osi-browser-msg">"Hey! How are you?"</div>
          <div className="osi-browser-sub">"What's up?" — Received in Browser</div>
        </div>
      </div>
    </div>

    <div className="osi-grid-5col">
      <div className="osi-rail left">
        <span className="osi-rail-text">Encapsulation Process</span>
        <span className="osi-rail-arrow">↓</span>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 1}}>
        <div className="osi-layer-title"><span>Application Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data ("Hey! How are you?")</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 1}}>
        <span>Processed application · Data-message</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 1}}>
        <div className="osi-layer-title"><span>Application Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 2}}>
        <div className="osi-layer-title"><span>Presentation Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 2}}>
        <span>HTML · Data Representation</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 2}}>
        <div className="osi-layer-title"><span>Presentation Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 3}}>
        <div className="osi-layer-title"><span>Session Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 3}}>
        <span>APIs · Session Establishment</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 3}}>
        <div className="osi-layer-title"><span>Session Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 4}}>
        <div className="osi-layer-title"><span>Transport Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 4}}>
        <span>Segments · TCP · End-to-End Connection</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 4}}>
        <div className="osi-layer-title">
          <span>Transport Layer</span>
          <span className="osi-pdu-badge">Segments</span>
        </div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 5}}>
        <div className="osi-layer-title"><span>Network Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
          <span className="osi-pdu-seg hdr-ip">IP</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 5}}>
        <span>Packets · IPv4 · Logical address</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 5}}>
        <div className="osi-layer-title">
          <span>Network Layer</span>
          <span className="osi-pdu-badge">Packets</span>
        </div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg hdr-ip">IP</span>
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 6}}>
        <div className="osi-layer-title"><span>Data Link Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">Data</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
          <span className="osi-pdu-seg hdr-ip">IP</span>
          <span className="osi-pdu-seg hdr-mac">MAC</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 6}}>
        <span>Frames · Ethernet · Physical address</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 6}}>
        <div className="osi-layer-title">
          <span>Data Link Layer</span>
          <span className="osi-pdu-badge">Frames</span>
        </div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg hdr-mac">MAC</span>
          <span className="osi-pdu-seg hdr-ip">IP</span>
          <span className="osi-pdu-seg hdr-tcp">TCP</span>
          <span className="osi-pdu-seg hdr-http">HTTP</span>
          <span className="osi-pdu-seg data">Data</span>
        </div>
      </div>

      <div className="osi-sender-cell" style={{gridRow: 7}}>
        <div className="osi-layer-title"><span>Physical Layer</span></div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">10100110101...</span>
        </div>
      </div>
      <div className="osi-center-cell" style={{gridRow: 7}}>
        <span>Bits · RS-232</span>
      </div>
      <div className="osi-receiver-cell" style={{gridRow: 7}}>
        <div className="osi-layer-title">
          <span>Physical Layer</span>
          <span className="osi-pdu-badge">Bits</span>
        </div>
        <div className="osi-pdu-bar">
          <span className="osi-pdu-seg data">bits</span>
        </div>
      </div>

      <div className="osi-rail right">
        <span className="osi-rail-arrow">↑</span>
        <span className="osi-rail-text">Decapsulation Process</span>
      </div>
    </div>

    <div className="osi-bridge">
      <span>Sender Physical Layer</span>
      <span className="osi-bridge-line"></span>
      <span className="osi-bridge-label">Signal Transmission: 11000110101... (bits ──► bits)</span>
      <span className="osi-bridge-line"></span>
      <span>Receiver Physical Layer</span>
    </div>

  </div>
</div>

## Layer-by-Layer Flow Summary

| Stage | Layer | Sender Box | Center Annotation | Receiver Box (PDU) |
| :--- | :--- | :--- | :--- | :--- |
| **7** | Application Layer | `[ Data ("Hey! How are you?") \| HTTP ]` | Processed application · Data-message | `[ HTTP \| Data ]` |
| **6** | Presentation Layer | `[ Data ]` | HTML · Data Representation | `[ Data ]` |
| **5** | Session Layer | `[ Data ]` | APIs · Session Establishment | `[ Data ]` |
| **4** | Transport Layer | `[ Data \| HTTP \| TCP ]` | Segments · TCP · End-to-End Connection | `[ TCP \| HTTP \| Data ]` (`Segments`) |
| **3** | Network Layer | `[ Data \| HTTP \| TCP \| IP ]` | Packets · IPv4 · Logical address | `[ IP \| TCP \| HTTP \| Data ]` (`Packets`) |
| **2** | Data Link Layer | `[ Data \| HTTP \| TCP \| IP \| MAC ]` | Frames · Ethernet · Physical address | `[ MAC \| IP \| TCP \| HTTP \| Data ]` (`Frames`) |
| **1** | Physical Layer | `[ 10100110101... ]` | Bits · RS-232 | `[ bits ]` (`Bits`) |

---

<details>
<summary>Night-Before-Exam Quick Summary</summary>

- **Encapsulation (Sender):** Moves **top-to-bottom** (Layer 7 → Layer 1), appending protocol headers from `[ Data | HTTP ]` down to `[ Data | HTTP | TCP | IP | MAC ]` and converting to `10100110101...` (Bits).
- **Decapsulation (Receiver):** Moves **bottom-to-top** (Layer 1 → Layer 7), stripping headers in reverse order (`MAC`, `IP`, `TCP`, `HTTP`) until the receiver browser displays `"Hey! How are you?"`.
- **PDU Sequence:** **Data-message** (Layers 7–5) → **Segments** (Layer 4) → **Packets** (Layer 3) → **Frames** (Layer 2) → **Bits** (Layer 1).
- **Addressing:** **Network Layer** uses logical addressing (`IPv4`), while **Data Link Layer** uses physical addressing (`MAC` / Ethernet).
- **Signal Bridge:** Only the **Physical Layer** transmits raw signals across the medium: `Signal Transmission: 11000110101... (bits ──► bits)`.

</details>
