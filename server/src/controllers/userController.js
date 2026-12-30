import User from "../models/User.js";
import { getRefreshSessionExpiry } from "../services/tokenService.js";

export async function getCurrentUser(req, res) {
  const sessionExpiresAt =
    (await getRefreshSessionExpiry(req.cookies?.refresh)) ??
    new Date(req.user.exp * 1000).toISOString();
  res.json({ email: req.user.email, sessionExpiresAt });
}

export async function getUsers(req, res) {
  const users = await User.find({})
    .select("email createdAt")
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  res.json(
    users.map(({ _id, email, createdAt }) => ({
      id: _id.toString(),
      email,
      createdAt,
    })),
  );
}
