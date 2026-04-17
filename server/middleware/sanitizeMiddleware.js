const stripDangerousKeys = (value) => {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(stripDangerousKeys);

  const out = {};
  for (const [k, v] of Object.entries(value)) {
    // Prevent Mongo operator injection / path traversal keys
    if (k.startsWith("$") || k.includes(".")) continue;
    out[k] = stripDangerousKeys(v);
  }
  return out;
};

export const sanitizeRequest = (req, _res, next) => {
  // Express v5 `req.query` is read-only; do not attempt to overwrite it.
  if (req.body && typeof req.body === "object") req.body = stripDangerousKeys(req.body);
  if (req.params && typeof req.params === "object") req.params = stripDangerousKeys(req.params);
  next();
};

