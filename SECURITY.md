# Security Policy

TokenStudio takes security seriously. We appreciate the work of security
researchers and contributors who help keep the platform and its users safe.
Please read this policy before submitting a report.

---

## Supported Versions

Only the versions listed below receive security fixes.

| Version                 | Status                | Security fixes                     |
| ----------------------- | --------------------- | ---------------------------------- |
| `main` branch           | ✅ Active development | ✅ Yes                             |
| Previous commits / tags | Superseded            | ❌ No — please test against `main` |

---

## Scope

### In scope

We are interested in vulnerabilities that could harm users or the integrity of
the TokenStudio protocol:

**Frontend / dApp**

- Cross-site scripting (XSS) that could execute arbitrary code in a user's
  browser.
- Wallet-draining UI — any page or component that causes a wallet to sign a
  transaction the user did not explicitly intend.
- Phishing vectors hosted on the official domain.
- Insecure handling of private keys or seed phrases.

### Out of scope

- Vulnerabilities in third-party libraries or upstream dependencies.
- Issues that require physical access to a user's device.
- Social engineering attacks targeting team members.

---

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Send your report to **security@tokenstudio.org**.

We will keep you updated throughout the process.

---

## Disclosure Policy

TokenStudio follows coordinated disclosure:

- Please do not publish or share details of a vulnerability before a fix has
  been released.
- We will not pursue legal action against researchers who act in good faith and
  follow this policy.
