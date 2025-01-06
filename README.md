# React Feature Flag Dashboard

A Product Delivery tool for deploying code safely. This LaunchDarkly clone features an ultra-fast Redis backend for <5ms flag evaluations and a React dashboard for Product Managers to toggle features. To eliminate complex logic building, the built-in AI translates plain English (e.g., "Only show to users in Canada") into strict JSON evaluation trees.

## Features
- **High-Performance Edge API:** Uses `ioredis` and Node.js for instant feature evaluations.
- **AI Rule Generation:** PMs type rules in plain English; the LLM outputs strict AST JSON rules (`{ operator: "EQUALS", property: "country", value: "CA" }`).
- **Cache Invalidation:** Flag evaluations include `ETag` hashes so clients know immediately when a flag state changes, preventing stale UI states.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start a local Redis server (e.g., via Docker):
   ```bash
   docker run -p 6379:6379 -d redis
   ```
3. Set environment variables:
   ```
   OPENAI_API_KEY=your_api_key
   REDIS_URL=redis://localhost:6379
   ```
4. Run the API:
   ```bash
   npm start
   ```

*(Note: The React components are in `src/frontend` and can be mounted into standard React applications).*

**Author:** Muhammad Rauf
