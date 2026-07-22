# BMI Calculator

A minimal, responsive Body Mass Index (BMI) calculator built with vanilla HTML, CSS, and JavaScript.

## Overview

Enter your height (cm) and weight (kg); the app validates the input, calculates your BMI, and shows which WHO category it falls into — plus a spectrum bar showing exactly where that number sits.

| Category       | BMI range     |
|----------------|---------------|
| Underweight    | < 18.5        |
| Normal         | 18.5 – 24.9   |
| Overweight     | 25 – 29.9     |
| Obese          | ≥ 30          |

### Features
- Field-level input validation with inline error messages
- Colour-coded result badge plus an animated spectrum bar showing where the BMI sits
- Reset button that clears the form and errors
- Smooth fade-in on the result, subtle shake on invalid input
- Fully responsive layout, from mobile to desktop
- Visible keyboard focus states and `prefers-reduced-motion` support

## Setup & execution

No installation or build step needed.

1. Clone the repository:
```bash
   git clone https://github.com/krishnaa021/bmi-calculator
   cd bmi-calculator
```
2. Open `index.html` directly in any modern browser.

   Optional — serve it locally instead:
```bash
   python -m http.server 8000
   # then visit http://localhost:8000
```

## Assumptions

- Height is entered in **centimetres**, weight in **kilograms** — no unit toggle, per the brief.
- Height is restricted to 50–300 cm and weight to 10–500 kg; values outside this range are treated as invalid, since they're almost certainly typos rather than real measurements.
- BMI category thresholds follow the standard WHO ranges.
- The display font (Space Grotesk) loads from Google Fonts over CDN, so it needs an internet connection on first load; it falls back to the system font automatically if that request fails, so the app still works offline.
- All calculation happens client-side — nothing is stored or sent anywhere.

## Assumptions

- Height is entered in **centimetres**, weight in **kilograms** — no unit toggle, per the brief.
- Height is restricted to 50–300 cm and weight to 10–500 kg; values outside this range are treated as invalid, since they're almost certainly typos rather than real measurements.
- BMI category thresholds follow the standard WHO ranges.
- The display font (Space Grotesk) loads from Google Fonts over CDN, so it needs an internet connection on first load; it falls back to the system font automatically if that request fails, so the app still works offline.
- All calculation happens client-side — nothing is stored or sent anywhere.