<div align="center">

# HorizonMaxx — White-Label Storefront (PWA)

### The consumer-facing storefront of the HorizonMaxx B2B commerce & business-intelligence platform

*The public web tier of a two-pillar system — software architecture meets data analytics — conceived, architected and delivered end to end.*

![Architecture](https://img.shields.io/badge/Software%20Architecture-System%20Design%20%7C%20SDLC-24292F)
![Analytics](https://img.shields.io/badge/Business%20Intelligence-KPIs%20%7C%20Dashboards%20%7C%20Reporting-0A66C2)
![Storefront](https://img.shields.io/badge/This%20repo-PWA%20(HTML%2FCSS%2FJS)-5A0FC8)
![Backend](https://img.shields.io/badge/Backend-Firebase%20(Firestore)-FFCA28)
![Hosting](https://img.shields.io/badge/Hosting-GitHub%20Pages-2088FF)

</div>

---

## About this repository

This repository contains the **white-label storefront** — the installable **Progressive Web App** that each retailer publishes as their own branded consumer shop. It is one component of the larger **HorizonMaxx** platform (the companion B2B ordering app and Firebase backend live in a separate repository).

> **Author & Owner:** Amro Alkhatib — **M.Sc. Wirtschaftsinformatik** (focus: *Business Intelligence, Reporting & Data Visualization*; coursework in *Software Architecture* and *IT-Governance / COBIT 2019*).

---

## 1. The Platform in One Paragraph

**HorizonMaxx** is a two-sided commerce platform for a German household-goods wholesale market. A wholesaler manages a catalogue and per-customer pricing through a native Android app; its retail customers both **order wholesale** and spin up their **own branded online shop** — this PWA — so they can sell to end customers **without the ~45 % commission** charged by social-commerce platforms. A business-intelligence layer (KPI dashboard, automated reporting, a transaction data pipeline) turns operations into decision-ready insight.

---

## 2. Problem & Market Context *(analysis-first)*

| Observation (data) | Insight | Action |
|---|---|---|
| ~45 % commission on social-commerce sales | Retailers lose unrecoverable margin | A **0 %-commission** white-label storefront |
| Orders handled manually, no structured data | No KPIs, no trend/basket visibility | A **transaction pipeline + KPI dashboard** |
| Products often bought together | Cross-sell potential unmeasured | A **bundle mechanism** (roadmap: association-rule mining) |

This mirrors the **market-basket analysis (Apriori)** and KPI-reporting work I do professionally.

---

## 3. What This Storefront Does

- **Per-retailer branding** — logo, accent colour auto-extracted from the logo, selectable themes.
- **Four languages** — German (default), Arabic (RTL), English, Turkish — localised at runtime.
- **Variant picker with per-colour imagery** — selecting a colour swaps the product image (Amazon/eBay style).
- **Structured international checkout** — street, postcode, city, country selector; on-device autofill; **no login**.
- **WhatsApp-based ordering** — a complete, itemised order, with the order also routed to the retailer's in-app inbox for fulfilment and invoicing.
- **Auto-hides out-of-stock items**, installable to the home screen, offline shell caching.

---

## 4. Architecture & Data Flow

```mermaid
flowchart LR
    A[Retailer builds shop in app] -. publishes .-> SF[White-label PWA]
    SF --> WSDK[Firebase Web SDK]
    WSDK -- public reads only --> FS[(Cloud Firestore)]
    C[End customer] --> SF --> WA[WhatsApp order] --> INBOX[Retailer order inbox]
    INBOX --> BI[KPIs & reporting]
```

**Design principles**

- **Zero paid infrastructure** — static hosting on GitHub Pages; the backend runs on Firebase's free tier.
- **Strict data isolation** — the public storefront reads only **denormalised public data**; wholesale prices and private records never reach the public web (enforced by Firestore security rules).
- **No build step** — vanilla HTML/CSS/JS keeps the storefront fast and dependency-free.

---

## 5. Technology & Tools

| Area | Stack |
|---|---|
| Storefront | Vanilla HTML/CSS/JS, PWA (service worker, manifest), Firebase Web SDK |
| Backend | Cloud Firestore (public read tier), security rules |
| Hosting / CI | GitHub Pages, GitHub Actions |
| Analytics / BI *(platform)* | KPI dashboards, data visualization, automated reporting, data modelling, ETL |

*Adjacent professional toolset: SQL · Power BI · Tableau · SAP Analytics Cloud · SAP BW/4HANA · Python · R · SPSS · DAX · DATEV.*

---

## 6. Development Methodology (SDLC)

Requirements & data analysis → data & system modelling → architecture → implementation → KPI/reporting design → testing (real devices) → continuous deployment → iteration against real operational KPIs.

---

## 7. How It Is Served

The storefront is a static PWA deployed to GitHub Pages. Each retailer's shop opens at:

```
https://amro-alkhatib.github.io/horizonmaxx-shop/?s=<retailer-id>
```

The shop's content (branding, products, availability) is read live from the retailer's published storefront document.

---

## License & Ownership

© Amro Alkhatib — M.Sc. Wirtschaftsinformatik. All rights reserved. Proprietary; no use, reproduction or distribution without the author's explicit written permission.
