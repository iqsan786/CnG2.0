## Quick orientation for AI coding agents

This file gives targeted, actionable guidance for working in this repo so an AI coder can be productive immediately.

1. Project layout (big picture)

- Frontend: [gilded-glow-experience-main](gilded-glow-experience-main) — a Vite + React + TypeScript + Tailwind UI app. Start point: [gilded-glow-experience-main/src/main.tsx](gilded-glow-experience-main/src/main.tsx#L1).
- Backend: [backend](backend) — Express/Node API that handles auth, orders and Razorpay payment flows. Server entry: [backend/index.js](backend/index.js#L1-L20).

2. How to run locally (commands)

- Frontend (dev):

```bash
cd gilded-glow-experience-main
npm install
npm run dev
```

- Backend (dev):

```bash
cd backend
npm install
npm run dev
```

Notes: frontend expects the API at `http://localhost:5000/api` (see [src/utils/api.ts](gilded-glow-experience-main/src/utils/api.ts#L1-L5)). Backend listens on port `5000` in [backend/index.js](backend/index.js#L20-L22).

3. Key integration points and env vars

- Razorpay: payment creation/verification in [backend/routes/payment.js](backend/routes/payment.js#L1-L40) and webhook at [backend/routes/webhook.js](backend/routes/webhook.js#L1-L40).
- Required env vars (backend): `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `ADMIN_EMAIL`, `MONGO_URI` (see [backend/config/db.js](backend/config/db.js#L1-L10)).

4. Data flow & important patterns

- Auth: frontend uses `src/utils/api.ts` endpoints and the `AuthProvider` context stores token+user in localStorage ([src/contexts/Authcontext.tsx](gilded-glow-experience-main/src/contexts/Authcontext.tsx#L1-L40)). Use `useAuth()` to access user/token.
- Orders/payments: frontend creates orders, backend uses Razorpay SDK, verifies signatures, then saves to MongoDB (`backend/models/order.js`) and sends emails (`backend/utils/sendmail.js`). When changing payment logic update both `payment.js` and `webhook.js`.
- UI primitives: shadcn-style components live in `gilded-glow-experience-main/src/components/ui/*` — follow their prop patterns when creating new UI components.

5. Project-specific conventions

- Keep UI primitives in `src/components/ui` and page-level components in `src/pages`.
- Shared hooks live in `src/hooks` (e.g., `use-toast`, `use-mobile`). Prefer these over ad-hoc implementations.
- Use React Router for navigation (`react-router-dom` is already used in pages).
- State: lightweight global state uses React Contexts (see `AuthProvider`, `StoreContext`). Persisted auth uses `localStorage` — change carefully to avoid breaking the login flow.

6. When editing payments, emails, or orders

- Always update both the verify route and the webhook handler because webhooks can be called independently of the client flow. See [backend/routes/payment.js](backend/routes/payment.js#L1-L80) and [backend/routes/webhook.js](backend/routes/webhook.js#L1-L120).
- Webhook receives raw body; keep `express.raw({ type: 'application/json' })` to validate the Razorpay signature.

7. Build, lint, and tests

- Frontend scripts are in [gilded-glow-experience-main/package.json](gilded-glow-experience-main/package.json#L1-L30): `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.
- Backend is simple: `npm start` / `npm run dev` (entry `index.js`).

8. Helpful file references

- Frontend API helpers: [gilded-glow-experience-main/src/utils/api.ts](gilded-glow-experience-main/src/utils/api.ts#L1-L40)
- Frontend contexts: [gilded-glow-experience-main/src/contexts/Authcontext.tsx](gilded-glow-experience-main/src/contexts/Authcontext.tsx#L1-L80) and [gilded-glow-experience-main/src/contexts/StoreContext.tsx](gilded-glow-experience-main/src/contexts/StoreContext.tsx#L1-L200)
- Backend entry & routes: [backend/index.js](backend/index.js#L1-L30), [backend/routes/payment.js](backend/routes/payment.js#L1-L120), [backend/routes/webhook.js](backend/routes/webhook.js#L1-L120)
- DB connect: [backend/config/db.js](backend/config/db.js#L1-L20)

9. What to avoid / gotchas

- Do not change the API base URL in `src/utils/api.ts` without coordinating frontend/backend runs. Hard-coded `http://localhost:5000/api` is used in many places.
- Webhook signature validation relies on the raw request body; changing middleware order can break validation.

If anything here is unclear or you want this adapted (more detail on tests, CI, or contributor rules), say which area to expand and I will iterate.
