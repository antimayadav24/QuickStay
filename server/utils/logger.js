const redact = (value) => {
  if (!value) return value;
  const s = String(value);
  if (s.length <= 8) return "***";
  return `${s.slice(0, 4)}***${s.slice(-4)}`;
};

export const logger = {
  info: (...args) => console.log("[INFO]", ...args),
  warn: (...args) => console.warn("[WARN]", ...args),
  error: (...args) => console.error("[ERROR]", ...args),
  debug: (...args) => {
    if (process.env.NODE_ENV !== "production") console.log("[DEBUG]", ...args);
  },
  redact,
};

