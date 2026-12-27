# React Feature Flag Dashboard: Targeting Sketch

React and Node.js sketch for a feature flag dashboard with Redis backed evaluation and AI generated targeting rules in plain English.

Full write-up: https://muhammadrauf.com/feature-flag-dashboard-react-targeting-rollout/

## Honest scope, read first

Checked on 2026-12-27 by static trace and syntax checks of the complete repository. Both backend files contain escaped template literals and cannot load as committed. The frontend is two JSX components with no HTML entry, bundler, build script, static serving, Tailwind setup, or root render call, and the top level index file is empty. The test file parses but imports the broken Redis client, and the package test script runs Jest style tests directly with Node instead of Jest. There is no lockfile. Dependencies were not installed, and Redis, the API, the frontend, the model, and tests were not run.

Do not use this sketch to control production features yet. There is no endpoint to create, toggle, list, or delete a flag, and the dashboard badge is hardcoded Enabled. Generated rules are displayed in the browser but never saved. Percentage rollout, stable bucketing, authentication, approval, and audit logging do not exist. Only EQUALS and ENDS_WITH rules evaluate, while the AI prompt also allows CONTAINS, STARTS_WITH, and GREATER_THAN, which silently return false. Mock rule generation returns the same fixed email rule for every prompt with no mock label, and live model JSON is unvalidated. The ETag header is sent but If-None-Match is never read, so conditional requests and 304 responses do not work. The under 5 ms evaluation claim is unmeasured.

## What exists

- Express evaluation endpoint definition with two rule operators
- Redis client definition with process memory fallback
- AI rule generation endpoint definition with fixed mock rule
- Two React flag card components with prompt input
- ETag header generation
- Jest style Redis client test

## Installation

```bash
git clone https://github.com/muhammadrauf786/React-Feature-Flag-Dashboard.git
cd React-Feature-Flag-Dashboard
npm install
npm start
```

Node.js 18 or newer and a local Redis server are the intended baseline. The documented start command will fail until source syntax is repaired, and the frontend still needs a build path.

## Safer workflow

1. Repair syntax, test runner, lockfile, and frontend build.
2. Add flag CRUD, environments, owners, expiry, and kill switch flags.
3. Add authentication, approval, and an immutable audit log.
4. Validate generated rules against one shared schema and preview affected users.
5. Implement percentage rollout with stable bucketing and evaluation reasons.
6. Ship an SDK with local cached definitions and safe defaults.

## Testing

Needed coverage: clean startup, Jest runner, flag CRUD, every operator, AND and OR groups, percentage bucketing stability, generated rule validation, mock labelling, conditional requests, Redis outage fallback, and dashboard save flow.

## Limitations

- Backend source cannot load, no frontend build path, wrong test runner, no lockfile
- No flag create, toggle, list, or delete endpoint, hardcoded Enabled badge
- Generated rules never saved, fixed unlabelled mock rule, unvalidated model JSON
- No percentage rollout, stable bucketing, segments, or evaluation reasons
- Three generated operators silently evaluate false
- No authentication, approval, audit, environments, or flag expiry
- ETag without conditional request handling, latency claim unmeasured

## Contributing

See CONTRIBUTING.md. Synthetic flag data only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
