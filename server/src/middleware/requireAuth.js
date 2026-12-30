import { readAccessToken } from "../services/tokenService.js";

export async function requireAuth(req, res, next) {
  try {
    req.user = await readAccessToken(req.cookies.access);
    next();
  } catch {
    res.status(401).json({ error: "Not logged in" });
  }
}
