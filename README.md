# OTP Verification Glass — Component 276

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-verification-glass/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, dependency-free runnable recreation of the 4.13-second screen recording.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Demo behaviour
- Four one-character OTP inputs
- Numeric-only typing, auto-advance, backspace navigation
- Paste a four-digit code
- SMS-style notification with a **Fill** action
- Sequential 3D flip/reveal animation for each digit
- Mint success state and Continue action
- Responsive layout

**Demo OTP: `4719`**

Any other four digits show an error. No real SMS is sent and no phone number is verified. This is a front-end interaction demo only.

## Project files
- `index.html` — screen structure and visible code-panel presentation
- `app.css` — glassmorphism, ambient gradients, responsive layout and animations
- `otp.js` — input behaviour, demo verification and flip sequence
- `source-extracts/App.tsx` — reconstructed component fragment based on the readable App.tsx panel
- `source-extracts/app.css.fragment` — readable CSS fragment from the video
- `source-extracts/otp.ts` — reconstructed animation fragment based on the readable otp.ts panel

## Source extraction accuracy
The recording shows only small code panels at the bottom of the screen, not the full original repository. The visible fragments have been transcribed/reconstructed as closely as legible. The main runnable project is a fresh vanilla HTML/CSS/JS implementation of the visible UI and interaction; it is not a byte-for-byte extraction of the original TSX project.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
