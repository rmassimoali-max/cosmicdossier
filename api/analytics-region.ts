import type { IncomingMessage, ServerResponse } from "node:http";

export default function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "application/json");
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.end("{}");
    return;
  }
  // Only the US is currently approved for default-on analytics.
  // Unknown and all other countries require explicit consent.
  const country = req.headers["x-vercel-ip-country"];
  res.end(JSON.stringify({ defaultGranted: country === "US" }));
}
