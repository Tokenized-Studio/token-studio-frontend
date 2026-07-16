# Contributing to TokenStudio Frontend

Welcome — and thank you for wanting to contribute! 🎉

TokenStudio Frontend is an open-source, no-code / low-code token creator
dashboard built on the Stellar blockchain. Whether you're a smart-contract
engineer, a frontend developer, a technical writer, or a designer, there is room
for you here. This guide will get you from zero to your first pull request.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Clone and Install](#clone-and-install)
- [Run the Frontend](#run-the-frontend)
- [Project Structure](#project-structure)
- [Branching and PR Workflow](#branching-and-pr-workflow)
- [Code Style](#code-style)
- [Commit Messages](#commit-messages)
- [Code of Conduct](#code-of-conduct)

---

## Prerequisites

Make sure the following tools are installed on your machine before you begin:

| Tool          | Minimum Version | Purpose                                                          |
| ------------- | --------------- | ---------------------------------------------------------------- |
| **Node.js**   | 20+             | Frontend build tooling and dev server                            |
| **npm**       | 10+             | Package management                                               |
| **Freighter** | Latest          | Stellar wallet browser extension for testing wallet interactions |

---

## Clone and Install

```bash
# 1. Fork the repo on GitHub, then clone your fork
git clone https://github.com/<your-username>/tokenstudio-frontend.git
cd tokenstudio-frontend

# 2. Install Node.js dependencies
npm install

# 3. Copy the example environment file and adjust if needed
cp .env.example .env
```

---

## Run the Frontend

```bash
# Verify the project compiles cleanly
npm run build

# Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**.

---

## Project Structure

```
tokenstudio-frontend/
├── src/                    # Frontend source (React + TypeScript)
├── public/                 # Static assets
├── .github/                # CI workflows, issue & PR templates
├── package.json            # Node.js scripts and dependencies
└── vite.config.ts          # Vite build configuration
```

---

## Branching and PR Workflow

### 1. Create a branch

Use one of these naming conventions:

```
feat/short-description   # New feature
fix/short-description    # Bug fix
docs/short-description   # Documentation update
refactor/short-description  # Code refactoring
```

### 2. Make your changes

Write clean, well-tested code. Follow the code style guidelines below.

### 3. Open a pull request

- PR title should match the issue title.
- Ensure the app builds without errors (`npm run build`) and typechecks
  successfully.

---

## Code Style

- **TypeScript Only** — All frontend code must be written in TypeScript.
- **No `any` Type** — The use of the `any` type is prohibited. Use specific
  types or interfaces.
- **Use @stellar/design-system Components** — When building UI components, use
  components from the `@stellar/design-system` library.
- **Formatting** — We use Prettier to format code. Run `npm run format` to
  auto-fix formatting.

---

## Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>: <short summary>

# Examples:
feat: add dashboard overview page
fix: prevent transaction broadcast errors
docs: update README.md quickstart guide
```

---

## Code of Conduct

All contributors are expected to adhere to our
[Code of Conduct](CODE_OF_CONDUCT.md).
