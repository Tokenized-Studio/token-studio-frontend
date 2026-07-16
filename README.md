# Token Studio Frontend

<div align="center">

![Token Studio Logo](public/assets/brand/logos/token-studio-logo.svg)

### Create, Deploy & Manage Custom Tokens on Stellar & Soroban

A lightweight, intuitive interface for tokenized workflows.

[![Built on Stellar](https://img.shields.io/badge/Built%20on-Stellar-purple)](https://stellar.org)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Tests](https://img.shields.io/badge/Tests-Vitest-green)](https://vitest.dev)

</div>

---

## ✨ Features

| Feature                           | Description                                                       |
| --------------------------------- | ----------------------------------------------------------------- |
| 🎨 **Intuitive Token Creator**    | User-friendly interface for designing and deploying custom tokens |
| 🔐 **Wallet Integration**         | Connect securely via Freighter, Albedo, and other Stellar wallets |
| 📊 **Token Management Dashboard** | Monitor, manage, and oversee token deployments                    |
| 🌙 **Dark Mode**                  | Beautiful light and dark theme support                            |
| 🌐 **Multi-Language**             | Localized UI for global audiences                                 |
| ♿ **Accessible**                 | WCAG-compliant with semantic HTML and keyboard navigation         |

---

## 📸 Screenshots

### Dashboard

![Token Studio Dashboard](public/assets/screenshots/dashboard.png) _Manage all
your tokens in one place_

### Token Creator

![Token Creator Interface](public/assets/screenshots/token-creator.png)
_Step-by-step token creation workflow_

### Wallet Integration

![Wallet Connection Modal](public/assets/screenshots/wallet-modal.png) _Secure
wallet connection interface_

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- A Stellar wallet (Freighter recommended)

### Installation

1. **Install dependencies**

   ```bash
   npm ci
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your network configuration.

3. **Start development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) (or configured port).

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 🏗️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Build:** Vite
- **Testing:** Vitest (unit), Playwright (E2E)
- **Styling:** CSS Modules
- **Wallet Integration:** Stellar SDK
- **i18n:** i18next
- **Error Tracking:** Sentry

---

## 🧪 Testing & Quality

**Run all tests:**

```bash
# Unit tests (Vitest)
npm run test:frontend

# E2E tests (Playwright)
npm run test:e2e

# Lint & format
npm run lint
npm run format
```

**Continuous Integration:** All tests and linters run automatically on PR via
GitHub Actions (`.github/workflows/`).

---

## 📚 Documentation

- **[Brand Guide](BRAND_GUIDE.md)** — Visual identity, typography, and design
  guidelines
- **[Contributing Guide](CONTRIBUTING.md)** — Development workflows and best
  practices
- **[Security Policy](SECURITY.md)** — Reporting vulnerabilities responsibly

---

## 📂 Project Structure

```
src/
├── components/        # Reusable React components
├── pages/             # Page-level components (routes)
├── hooks/             # Custom React hooks
├── lib/               # Utilities and APIs
├── locales/           # i18n translations
├── providers/         # Context providers (wallet, network, etc.)
├── types/             # TypeScript definitions
└── utils/             # Helper functions

public/assets/
├── brand/             # Logos and brand assets
└── screenshots/       # App UI screenshots (for docs)

.github/workflows/     # CI/CD pipelines
```

---

## 🔑 Key Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview production build

# Testing
npm run test:frontend    # Run unit tests
npm run test:e2e         # Run E2E tests
npm run coverage         # Test coverage report

# Quality
npm run lint             # ESLint check
npm run format           # Format code with Prettier

# Utilities
npm run generate:clients # Generate blockchain clients
git show --name-only     # View last commit changes
```

---

## 🌍 Localization

Token Studio supports multiple languages (see `src/locales/`). To add a new
language:

1. Create `src/locales/[lang-code].json`
2. Add translations matching the English (`en.json`) structure
3. Update `i18n.ts` with the new language

---

## 🎨 Design System

Token Studio follows a cohesive design system. Refer to
[BRAND_GUIDE.md](BRAND_GUIDE.md) for:

- Color palette & accessibility
- Typography guidelines
- Component patterns
- Brand usage rules

---

## 🔗 Blockchain Integration

Connects to:

- **Stellar Network** — Main and testnet
- **Soroban Contracts** — Smart contract interaction

Wallets supported:

- Freighter
- Albedo
- Other Stellar-compatible signers

---

## 📝 Repository History

Previously named "learnvault" — all references have been updated to
`tokenstudio-frontend`. Full git history is retained.

---

## 📄 License

Licensed under [Apache License 2.0](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for
guidelines on:

- Code style and linting
- Branch naming conventions
- Pull request process
- Testing requirements

---

## ❓ Support & Feedback

- 🐛 **Bug Reports:** Open an issue with reproduction steps
- 💡 **Feature Requests:** Discuss in issues or project discussions
- 📧 **Security Issues:** See [SECURITY.md](SECURITY.md) for responsible
  disclosure

---

<div align="center">

**Built with ❤️ on Stellar**

[⬆ Back to top](#token-studio-frontend)

</div>
