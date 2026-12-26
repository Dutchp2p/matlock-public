# Matlock DevTools Accessibility Statement

**Publisher:** Matlock by Dutch P2P · https://matlock.dutchp2p.com

Matlock DevTools is designed so developers across abilities, assistive technologies, operating systems, and languages can scan code, review findings, lock tests, and navigate documentation comfortably.

---

## 1. Accessibility Commitment (WCAG 2.1 AA)

We target **WCAG 2.1 Level AA** conformance across the Matlock DevTools Desktop application, the opt-in Local Browser UI (`matlock ui`), and `https://matlock.dutchp2p.com`:

- **Full Keyboard Navigation:** All primary screens, modals, dropdowns, forms, and the 4-scope quick search (`Ctrl+K`) are operable by keyboard, with visible focus indicators and predictable `Escape` dismissal.
- **High-Contrast Themes & Text Scaling:** Both **Obsidian Dark** and **Clean Day** modes maintain clear foreground/background contrast without flashing effects or decorative noise, and layouts support up to 200% text scaling.
- **Semantic Structure & Screen Readers:** Pages and views expose semantic landmarks, clear heading hierarchies, descriptive button/link labels, and structured ARIA / screen-reader semantics.

## 2. Supported Environments

Accessibility features are tested and maintained across:

- **Desktop & CLI Platforms:** Windows 10/11, Linux (`AppImage` / `.deb`), GoogleBook OS (`.deb`), and macOS `arm64` (CLI and opt-in Local Browser UI via `matlock ui`).
- **Web Browsers:** Current versions of Chromium-based browsers, Firefox, and Safari on `https://matlock.dutchp2p.com` (including the Free Local Browser Scan, `/<lang>/search`, and Owner's Manual).
- **9 Supported Languages & RTL Parity:** English, Español, Português, Français, Deutsch, 简体中文, العربية (full `dir="rtl"` right-to-left layout with Eastern Arabic numerals `٠–٩`), 日本語, and 한국어.

## 3. Known Limitations

We prefer transparent reporting over vague claims:

- **Native macOS Desktop GUI:** A native macOS desktop window is currently deferred; macOS `arm64` users can use the CLI and the opt-in Local Browser UI (`matlock ui`), which runs inside any accessible browser on `127.0.0.1` with the same screens and keyboard navigation as the desktop app.
- **Third-Party Terminal Screen Readers:** Interactive terminal layouts and ANSI color formatting can vary across operating-system terminal emulators and screen readers. When using assistive technology in the terminal, pass `--json` for structured output or launch `matlock ui` for full browser accessibility support.

## 4. How to Report Accessibility Barriers

If you encounter an accessibility barrier in the desktop app, Local Browser UI, CLI output, Owner's Manual, or website, please let us know so we can fix it:

- **Web Form:** [Support & Contact](https://matlock.dutchp2p.com/en/contact/)
- **Email:** **`dutch@dutchp2p.com`** (include `[ACCESSIBILITY]` in the subject line)

Please include the affected page or screen, operating system, browser or terminal emulator, assistive technology (if any), and steps to reproduce the issue.

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com
