# TokenStudio Frontend

[![Built on Stellar](https://img.shields.io/badge/Built%20on-Stellar-purple)](https://stellar.org)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

TokenStudio Frontend is a visual, no-code / low-code dashboard designed to make
deploying and managing custom tokens on the Stellar network accessible to
anyone. Designed with rich user interface cues, responsive layouts, and
interactive builders, TokenStudio enables users to design, deploy, and execute
transactions on Stellar Classic Assets and Soroban Smart Token engines without
writing a single line of code.

---

## Key Features

- **Interactive Token Sandbox**: Design tokens live in a preview window,
  toggling rules (Mintable, Burnable, Clawback) to see how your token code
  configuration dynamically updates before deploying on-chain.
- **On-Chain Deployer**: Connect your wallet (Freighter, Albedo, etc.) to
  securely build, sign, and broadcast token deployment transactions directly to
  the Stellar testnet or mainnet.
- **Asset Manager**: A centralized management interface where creators can query
  live XLM balances, mint new tokens, burn supply, or initiate transfers.
- **Ecosystem Token Explorer**: Search, inspect, and track ecosystem assets
  (like USDC, EURC, yXLM, and AQUA) along with newly deployed custom tokens.
- **Testnet Friendbot Faucet**: Request testnet XLM directly from the dashboard
  to instantly fund your creator account.

---

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: TailwindCSS, Vanilla CSS, Stellar Design System
- **Blockchain Connection**: `@stellar/stellar-sdk` &
  `@creit.tech/stellar-wallets-kit`
- **Animations**: `framer-motion`

---

## Setup & Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the environment variables template file to `.env`:

```bash
cp .env.example .env
```

### 3. Run Dev Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build Production Bundle

To compile and package the application for production:

```bash
npm run build
```

---

## License

This project is licensed under the Apache 2.0 License - see the
[LICENSE](LICENSE) file for details.
