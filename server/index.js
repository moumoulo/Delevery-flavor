// Delivery Flavor API — minimal Express server (prototype).
//
// Data is kept in memory and resets on restart. There is no database yet,
// and no seeded/demo user: accounts are created through /api/auth/register.
//
// Secrets come from environment variables only. In production the server
// refuses to start without a strong JWT_SECRET. A secret that was ever
// committed to the repository must be treated as exposed and never reused.
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, randomUUID } from "node:crypto";

const PORT = Number(process.env.PORT || 3001);
const NODE_ENV = process.env.NODE_ENV || "development";
const CORS_ORIGINS = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

let jwtSecret = process.env.JWT_SECRET || "";
if (!jwtSecret || jwtSecret.length < 32) {
  if (NODE_ENV === "production") {
    console.error(
      "FATAL: JWT_SECRET is missing or shorter than 32 characters. " +
        "Set a long random JWT_SECRET in the environment before starting in production."
    );
    process.exit(1);
  }
  // Development only: ephemeral secret so tokens die with the process.
  jwtSecret = randomBytes(32).toString("hex");
  console.warn(
    "WARNING: JWT_SECRET is not set (or too short). Using an ephemeral " +
      "development secret; tokens will not survive a restart. " +
      "Set JWT_SECRET in .env — see .env.example."
  );
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

// Minimal CORS allowlist (no wildcard).
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && CORS_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  }
  if (req.method === "OPTIONS") return res.sendStatus(204);
  return next();
});

// ---- In-memory sample data (prices in DZD) -------------------------------
const restaurants = [
  {
    id: "1",
    name: "Restaurant 1",
    category: "Fast food",
    rating: 4.5,
    menu: [
      { id: "1-1", name: "Burger", price: 600 },
      { id: "1-2", name: "Fries", price: 250 },
      { id: "1-3", name: "Soda", price: 100 },
    ],
  },
  {
    id: "2",
    name: "Restaurant 2",
    category: "Pizza",
    rating: 4.2,
    menu: [
      { id: "2-1", name: "Margherita", price: 900 },
      { id: "2-2", name: "Pepperoni", price: 1200 },
    ],
  },
];

const users = []; // { id, email, passwordHash }
const orders = []; // { id, userId, restaurantId, items, total, address, status, createdAt }

function publicUser(user) {
  return { id: user.id, email: user.email };
}

function issueToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, jwtSecret, {
    expiresIn: "7d",
  });
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Authentication required." });
  }
  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = { id: payload.sub, email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}

// ---- Routes ----------------------------------------------------------------
app.get("/health", (req, res) => {
  res.json({ ok: true, service: "delivery-flavor-api" });
});

app.get("/api/restaurants", (req, res) => {
  res.json(
    restaurants.map(({ menu, ...restaurant }) => ({
      ...restaurant,
      menuItemCount: menu.length,
    }))
  );
});

app.get("/api/restaurants/:id", (req, res) => {
  const restaurant = restaurants.find((r) => r.id === req.params.id);
  if (!restaurant) {
    return res.status(404).json({ error: "Restaurant not found." });
  }
  return res.json(restaurant);
});

app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }
  if (typeof password !== "string" || password.length < 8) {
    return res
      .status(400)
      .json({ error: "Password must be at least 8 characters." });
  }
  const normalizedEmail = email.toLowerCase();
  if (users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({ error: "Email already registered." });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: randomUUID(), email: normalizedEmail, passwordHash };
  users.push(user);
  return res
    .status(201)
    .json({ user: publicUser(user), token: issueToken(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password are required." });
  }
  const user = users.find((u) => u.email === email.toLowerCase());
  // Same message either way so accounts cannot be enumerated.
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password." });
  }
  return res.json({ user: publicUser(user), token: issueToken(user) });
});

app.post("/api/orders", authRequired, (req, res) => {
  const { restaurantId, items, address } = req.body || {};
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  if (!restaurant) {
    return res.status(404).json({ error: "Restaurant not found." });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Order items are required." });
  }
  if (typeof address !== "string" || address.trim().length < 5) {
    return res.status(400).json({ error: "A delivery address is required." });
  }

  // Prices are always recomputed from the server-side menu, never trusted
  // from the client.
  const orderItems = [];
  let total = 0;
  for (const item of items) {
    const quantity = item?.quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      return res
        .status(400)
        .json({ error: "Each quantity must be an integer between 1 and 50." });
    }
    const menuItem = restaurant.menu.find((m) => m.id === item.id);
    if (!menuItem) {
      return res.status(400).json({ error: "Unknown menu item in order." });
    }
    orderItems.push({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      quantity,
    });
    total += menuItem.price * quantity;
  }

  const order = {
    id: randomUUID(),
    userId: req.user.id,
    restaurantId: restaurant.id,
    items: orderItems,
    total,
    currency: "DZD",
    payment: "cash_on_delivery",
    address: address.trim(),
    status: "placed",
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  return res.status(201).json(order);
});

function findOwnedOrder(req, res) {
  const order = orders.find((o) => o.id === req.params.id);
  // 404 (not 403) for other users' orders so existence is not leaked.
  if (!order || order.userId !== req.user.id) {
    res.status(404).json({ error: "Order not found." });
    return null;
  }
  return order;
}

app.get("/api/orders/:id", authRequired, (req, res) => {
  const order = findOwnedOrder(req, res);
  if (order) res.json(order);
});

app.get("/api/orders/:id/track", authRequired, (req, res) => {
  const order = findOwnedOrder(req, res);
  if (order) {
    res.json({
      id: order.id,
      status: order.status,
      createdAt: order.createdAt,
      // Live GPS tracking is not implemented yet.
      driverLocation: null,
    });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found." });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body." });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Delivery Flavor API listening on http://localhost:${PORT}`);
});
