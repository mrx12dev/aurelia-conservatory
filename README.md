<div align="center">

# 🌿 Aurelia Conservatory

**An editorial botanical glasshouse showcase & timed-entry reservation experience built with Bootstrap 5.3.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap_5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

*Defaulting to **Twilight (Dark Mode)** with expressive **Fraunces** & **Outfit** typography, zero external images, and live tabular pricing.*

</div>

---

## ✨ Overview

**Aurelia Conservatory** is a frontend showcase for a fictional architectural botanical glasshouse sanctuary. Designed as a calm, high-contrast visitor guide and booking flow, it demonstrates how far you can push **Bootstrap 5.3** with custom CSS variables, layered inline SVG art, and tactile vanilla JavaScript interactions.

---

## 🎯 Key Features

- **Twilight-First Adaptive Theming** — Launches in dark mode (`[data-bs-theme="dark"]`) by default with a smooth toggle to **Daylight** mode, persisted via `localStorage`.
- **Zero External Image Assets** — Built entirely with layered CSS gradients, subtle SVG grain overlays, and custom inline botanical line-art & seasonal light studies.
- **Simulated Microclimate Telemetry** — Live-feeling hero status card displaying glasshouse temperature, humidity, UV index, and mist cycle status with `tabular-nums`.
- **Pavilion Explorer & Dossier Modals** — Filterable showcase across three pavilions (**Cloud Forest**, **Alpine Stone**, and **Citrus Orangery**) with interactive botanical dossier modals.
- **Seasonal Journal & Visitor Guide** — Asymmetric carousel of seasonal light studies paired with a clean, borderless FAQ & etiquette accordion.
- **Admission & Visiting Hours** — Tiered admission cards (**General Admission**, **Evening Twilight**, **Botanical Member / Student**) wired directly into the booking drawer.
- **Interactive Static Calculator** — Offcanvas reservation drawer featuring:
  - Tier selection pills & timed-entry slot picker with live remaining-spot counters
  - Adult, Student, and Child `+/-` guest steppers
  - Optional **Guided Audio Tour** toggle (`+$6 / guest`)
  - Real-time subtotal, add-on, preservation fee (`$2 / adult`), and grand total calculation
- **Reservation Feedback & Redirect** — Submitting **Reserve Pass** displays a Bootstrap Toast confirmation and redirects to [`github.com/mrx12dev`](https://github.com/mrx12dev).

---

## 🗂️ Project Structure

```text
aurelia-conservatory/
├── index.html   # Semantic layout, Bootstrap 5.3 components, inline SVGs & modals
├── style.css    # Twilight/Daylight CSS variables, typography, grain & motion rules
├── script.js    # Theme persistence, pavilion filtering, static calculator & toast flow
├── .gitignore
└── README.md
