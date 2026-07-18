# Token Studio Frontend

<div align="center">

![Token Studio Hero Banner](public/assets/brand/hero.png)

# 🪙 Token Studio

### Design, Deploy & Manage Custom Tokens on Stellar & Soroban

A premium, visual, zero-code interface to configure and launch custom tokens on
the Stellar network.

[![Built on Stellar](https://img.shields.io/badge/Built%20on-Stellar-7C3AED?style=for-the-badge&logo=stellar&logoColor=white)](https://stellar.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-2563EB.svg?style=for-the-badge)](https://opensource.org/licenses/Apache-2.0)

[Explore Features](#-features) • [View Screenshots](#-screenshots) •
[Quick Start](#-quick-start) • [Architecture](#-architecture) •
[Documentation](#-documentation)

</div>

---

## 📖 Introduction

**Token Studio** is a Web3 frontend application designed to democratize
tokenization on the Stellar blockchain. By leveraging Stellar Classic Assets and
native Soroban Smart Contracts, creators, developers, and enterprises can
configure, deploy, and manage custom tokens in seconds without writing a single
line of smart contract code.

Built with **React 19**, **Vite**, **Tailwind CSS**, and the **Stellar SDK**, it
offers a fully responsive, localized, and accessible interface optimized for
both desktop and mobile devices.

---

## ✨ Features

| Feature                         | Description                               | Key Capabilities                                            |
| :------------------------------ | :---------------------------------------- | :---------------------------------------------------------- |
| 🎨 **Intuitive Token Creator**  | Step-by-step visual creation wizard       | Classic & Soroban tokens, supply cap, custom metadata.      |
| 🔐 **Universal Wallet Connect** | Secure authentication and signing         | Freighter, Albedo, and Ledger hardware wallet support.      |
| 📊 **Token Dashboard**          | Comprehensive token registry and explorer | Live transaction history, supply management, auth controls. |
| 🛡️ **Advanced Auth Control**    | Manage regulatory flags directly on-chain | Mintable, burnable, clawback, and auth-required flags.      |
| 🌗 **Premium Dark Theme**       | Cozy, glassmorphism-based design system   | Custom light & dark modes compliant with brand aesthetics.  |
| 🌐 **Multi-Language Support**   | Full internationalization (i18n)          | Seamlessly switch between localized interfaces.             |
| ♿ **Accessibility (a11y)**     | WCAG-compliant frontend                   | Full semantic HTML, ARIA tags, and keyboard navigation.     |

---

## 📸 Screenshots

### 📊 Token Management Dashboard

![Token Studio Dashboard](public/assets/screenshots/dashboard.png) _A
high-fidelity mockup of the Token Studio Dashboard, featuring wallet status,
token volume trends, and custom deployed assets._

### 🪙 Token Creator Wizard

![Token Creator Interface](public/assets/screenshots/token-creator.png) _A
step-by-step wizard to customize token parameters, select token engines
(Soroban/Classic), and toggle flags._

### 🔌 Wallet Integration

![Wallet Connection Modal](public/assets/screenshots/wallet-modal.png) _Clean,
modal overlay for connecting Freighter, Albedo, or Ledger hardware wallets to
interact with the Stellar network._

---

## ⚙️ Architecture & Workflow

Token Studio operates as a pure client-side application that securely constructs
transactions and delegates signing authority to user-controlled Stellar wallets.

```mermaid
graph TD
    User([User / Creator]) -->|Interacts with UI| TS[Token Studio Frontend]
    TS -->|Requests Signature| Wallet[Freighter / Albedo Wallet]
    Wallet -.->|Approves Transaction| TS
    TS -->|Broadcasts Transaction| Horizon[Stellar Horizon / RPC Node]
    Horizon -->|Executes Classic Mint/Burn| StellarClassic[Stellar Classic Assets]
    Horizon -->|Invokes WASM Smart Contract| Soroban[Soroban Smart Contracts]

    style TS fill:#2563EB,stroke:#333,stroke-width:2px,color:#fff
    style Wallet fill:#7C3AED,stroke:#333,stroke-width:2px,color:#fff
    style Horizon fill:#06B6D4,stroke:#333,stroke-width:2px,color:#fff
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **yarn**
- A Stellar wallet browser extension installed (e.g.,
  [Freighter Wallet](https://www.freighter.app/))

### Setup & Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/tokenised-studio/tokenstudio-frontend.git
   cd tokenstudio-frontend
   ```

2. **Install Project Dependencies**

   ```bash
   npm ci
   ```

3. **Configure Environment Variables**

   ```bash
   cp .env.example .env
   ```

   _Edit `.env` and set your preferred network configurations (testnet or
   mainnet) and RPC nodes._

4. **Run the Development Server**

   ```bash
   npm run start
   ```

   _The application will boot up at
   [http://localhost:5173](http://localhost:5173)._

5. **Build for Production**
   ```bash
   npm run build
   ```
   _Compiles and minifies assets into the `dist/` directory, optimized for
   immediate deployment (e.g., Vercel, Netlify)._

---

## 🛠️ Tech Stack

- **Core Framework:** React 19 (Functional components, hooks) & TypeScript
- **Build & Dev Tooling:** Vite 8 (Ultra-fast HMR and bundling)
- **Styling System:** CSS Modules & Tailwind CSS (Utility classes and custom
  theme configurations)
- **Web3 Integrations:** `@stellar/stellar-sdk` &
  `@creit.tech/stellar-wallets-kit`
- **Animations:** Framer Motion (Fluid transitions, card animations, and page
  fades)
- **Charting & Analytics:** Recharts (Dynamic asset analytics and token metrics)
- **i18n & Localization:** i18next (Multi-language translations engine)
- **Telemetry & Error Reporting:** Sentry Browser

---

## 🧪 Testing & Quality Assurance

Ensure code reliability and consistency by running the automated testing suite:

```bash
# Run Unit & Integration Tests (Vitest)
npm run test:frontend

# Run E2E Tests (Playwright)
npx playwright test

# Check TypeScript compilations
npm run typecheck

# Code Formatting & Linting Check
npm run lint
npm run format
```

---

## 📂 Project Directory Structure

```
tokenstudio-frontend/
├── src/
│   ├── components/        # Reusable global UI elements (Buttons, Modals, Forms)
│   ├── pages/             # Route-level page components (Home, Dashboard, Creator)
│   ├── hooks/             # Custom React Hooks (useWallet, useTokenOperations)
│   ├── lib/               # Network clients, API setup, and global utility integrations
│   ├── locales/           # Translation dictionaries for multi-language support (i18n)
│   ├── providers/         # Global Context Providers (WalletContext, ThemeContext)
│   ├── types/             # Common TypeScript interfaces & declarations
│   └── utils/             # Helper utilities, parsing tools, and formatting scripts
├── public/
│   └── assets/
│       ├── brand/         # Logos, icons, and hero illustrations
│       └── screenshots/   # App previews for documentation
├── .github/workflows/     # CI/CD pipeline declarations
└── tsconfig.json          # TypeScript compilation settings
```

---

## 🎨 Design System

Token Studio adheres to a premium Web3 design scheme utilizing custom neon
accents on dark backgrounds. For detailed guidelines regarding:

- Typography, font scales, and primary sizes (Inter font family)
- The brand color palette (Brand Blue `#2563EB`, Accent Aqua `#06B6D4`, Deep
  Purple `#7C3AED`)
- Interface components, padding standards, and form layouts

Please refer to the **[Brand Guide](BRAND_GUIDE.md)**.

---

## 🌍 Internationalization

Adding a new language translation is straightforward:

1. Create a translation JSON file in `src/locales/` (e.g., `es.json` for
   Spanish).
2. Populate it with translations matching the keys inside `src/locales/en.json`.
3. Register the new language code in `src/i18n.ts`.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve Token Studio, please review
our **[Contributing Guide](CONTRIBUTING.md)** first. For security-related
issues, consult the **[Security Policy](SECURITY.md)**.

---

## 📄 License

This project is licensed under the Apache License 2.0 - see the
**[LICENSE](LICENSE)** file for details.

---

<div align="center">

**Created with ❤️ by the Token Studio Team**

[⬆ Back to Top](#token-studio-frontend)

</div>
