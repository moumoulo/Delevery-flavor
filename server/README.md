# Backend — Delivery Flavor API

Minimal Express server in `server/index.js` (ES modules). Data is kept in
memory and resets on restart; there is no database yet.

## Run

From the repository root:

```bash
cp .env.example .env   # set JWT_SECRET (required in production)
npm run server         # http://localhost:3001
```

In production (`NODE_ENV=production`) the server refuses to start unless
`JWT_SECRET` is set to a random string of at least 32 characters. Never
commit a real secret, and never reuse a secret that was previously
committed to this repository — treat it as exposed.

## Endpoints

- `GET /health`
- `GET /api/restaurants`, `GET /api/restaurants/:id`
- `POST /api/auth/register`, `POST /api/auth/login`
- `POST /api/orders` (Bearer token; total recomputed from the server menu;
  payment is cash on delivery)
- `GET /api/orders/:id`, `GET /api/orders/:id/track` (order owner only)
