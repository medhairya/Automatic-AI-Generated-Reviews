# Multilingual Review QR Code System (Gemini AI Powered)

A fast, responsive, and high-converting single-page web application designed for a physiotherapy clinic to maximize 5-star Google reviews. 

Patients can select their treatment language (English, Hindi, or a configurable State Language), customize their experience details (therapies received and recovery vibes), generate a unique positive review in seconds using Gemini AI, copy it, and paste it directly onto the clinic's Google Review page.

---

## ✨ Features

- **🌐 Multilingual by Design**: Supports English, Hindi, and custom statewide languages (e.g., Marathi, Tamil, Kannada, Telugu, Gujarati, Bengali). The entire UI translates dynamically when a language is selected.
- **🧠 Natural AI Generation**: Uses the Gemini API to write conversational, realistic, and non-repetitive reviews based on the patient's selected therapy and experience.
- **⚡ High-Conversion Flow (2-Step Wizard)**:
  - **Step 1**: Tapping "Copy to Clipboard" copies the text instantly (with tactile animations).
  - **Step 2**: Unlocks the pulsing "Submit on Google" button, opening the direct Google review box in a new tab.
- **📱 Mobile-First Design**: Responsive medical-themed interface featuring modern glassmorphism, custom icons, and smooth micro-animations.
- **⚙️ Admin settings dashboard**: A hidden panel (accessible via the floating gear icon) allowing clinic owners to update the clinic details, doctor name, services, statewide language, and Gemini API keys without touching the code.
- **📷 Counterside QR Code Generator**: Generates a QR code pointing directly to the web app. Owners can download it, print it, and display it at the reception counter.

---

## 🛠️ Technology Stack

- **Core**: HTML5, Vanilla JavaScript (ES6 Modules)
- **Styling**: Vanilla CSS3 (Custom design tokens, Responsive Flex/Grid, Keyframe Animations)
- **Bundler/Dev Server**: [Vite](https://vite.dev/)
- **Libraries**: `qrcode` (Dynamic browser QR rendering)
- **AI Integration**: Gemini API (`gemini-2.5-flash` endpoint via secure fetch)

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### 2. Installation
Open your terminal in the project directory (`E:\Projects\Auto Reviews using AI`) and run:
```bash
npm install
```

### 3. Running Locally
Launch the Vite local development server:
```bash
npm run dev
```
Open the provided local address (usually `http://localhost:5173`) in your web browser.

> [!TIP]
> **Mobile Testing**: To test on an actual mobile device, run:
> ```bash
> npm run dev -- --host
> ```
> Connect your phone to the same Wi-Fi network as your computer, then scan or type the **Network IP Address** shown in the terminal (e.g. `http://192.168.1.15:5173`).

---

## ⚙️ Configuration & Customization

You can predefine clinic profiles in two ways:

### Method A: Static Configuration (`config.js`)
Edit the [config.js](file:///E:/Projects/Auto%20Reviews%20using%20AI/config.js) file directly. This is ideal if you are deploying the app to a static web server:
```javascript
export const CLINIC_CONFIG = {
  clinicName: "Elite Physiotherapy & Rehab Clinic",
  doctorName: "Dr. Ananya Sharma (PT)",
  services: [
    "Back Pain & Sciatica Therapy",
    "Post-Surgery Rehabilitation",
    "Sports Injury & Recovery"
  ],
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",
  statewideLanguage: {
    name: "Marathi",
    nativeName: "मराठी",
    code: "mr"
  },
  geminiApiKey: "YOUR_GEMINI_API_KEY" // Insert Gemini Key here
};
```

### Method B: Dynamic Settings Panel (In-App)
1. Launch the app and click the **Gear Icon** in the bottom-right corner.
2. Complete the configuration form:
   - Clinic details, doctor profile, and comma-separated services.
   - Direct Google review link.
   - Target regional language (name, native script, and ISO code).
   - Your **Gemini API Key**.
3. Click **Save Settings**. (Settings are immediately cached in the browser's `localStorage` and will persist across refreshes).
4. View and click **Download QR Image** in the panel to download the QR code image.

---

## 🔒 Security Best Practice

> [!WARNING]
> This is a serverless front-end SPA where the Gemini API calls occur directly inside the client's browser.
> - For internal clinic tablets or devices managed by staff, pre-configuring or entering the API key is completely safe.
> - If deploying this URL to a public website where anyone can view source files, it is recommended to set up a simple backend proxy server (such as a Netlify/Vercel serverless function) to hide your Gemini API key.
