# Product Requirements Document (PRD)

**Project Title:** React Feature Flag Dashboard
**Category:** Full Stack Cloud & DevOps
**Target Audience:** DevOps, Product Managers.

## 1. Executive Summary & Objective
A LaunchDarkly clone. The "React Feature Flag Dashboard" allows Product Managers to toggle features on/off for specific user segments (e.g., "Enable dark mode only for Beta testers in Canada"). The AI feature auto-generates the complex JSON ruleset required for the edge routing, allowing non-technical PMs to type plain English targeting rules.

## 2. Core Features & Capabilities
- **React Control Panel:** A dashboard to create and manage flags, featuring percentage-based rollouts (e.g., 10% of users).
- **AI Rule Generation:** Translates "Users whose email ends in @apple.com" into a strict JSON evaluation tree (`{ operator: 'ENDS_WITH', property: 'email', value: '@apple.com' }`).
- **Edge API:** A lightweight Node.js/Redis backend that serves the flag states in <5ms to client applications.

## 3. Technical Specifications & Architecture
- **Language/Framework:** React (Frontend) + Node.js (Backend).
- **Paradigm:** Feature Management SaaS.
- **Dependencies:** `react`, `ioredis`, `openai`.

### 3.1 Required Directory Structure
```text
React_Feature_Flag_Dashboard/
├── React_Feature_Flag_Dashboard_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── frontend/
│   │   ├── App.js
│   │   └── FlagManager.js
│   └── backend/
│       ├── api.js
│       └── redis_client.js
└── tests/
    └── flags.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Product Delivery Tooling" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Feature Flag Dashboard`.
  - **Commit 2:** Message: `Build Node.js/Redis high-performance Edge API`.
  - **Commit 3:** Message: `Add React UI and LLM rule JSON generator`.

## 5. Security & Edge Cases
- **Stale Flags:** Client apps caching feature flags aggressively can cause users to get stuck with broken features. The backend MUST include an ETag or WebSocket invalidation hook to instantly notify connected clients when a flag is toggled.
