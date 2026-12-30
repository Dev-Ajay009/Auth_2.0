import {
  loginUser,
  logoutUserSession,
  refreshUserSession,
  registerUser,
} from "../services/authService.js";
import {
  accessTokenTtlSeconds,
  refreshTokenTtlSeconds,
} from "../services/tokenService.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
};
const refreshCookieOptions = { ...cookieOptions, path: "/api/auth" };

function sendAuthenticatedResponse(res, result) {
  res.cookie("access", result.tokens.accessToken, {
    ...cookieOptions,
    maxAge: accessTokenTtlSeconds * 1000,
  });
  res.cookie("refresh", result.tokens.refreshToken, {
    ...refreshCookieOptions,
    maxAge: refreshTokenTtlSeconds * 1000,
  });
  res.json({
    ...result.user,
    sessionExpiresAt: result.tokens.refreshExpiresAt,
  });
}

export async function register(req, res) {
  const { email, password } = req.body ?? {};
  sendAuthenticatedResponse(res, await registerUser(email, password));
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  sendAuthenticatedResponse(res, await loginUser(email, password));
}

export async function refresh(req, res) {
  sendAuthenticatedResponse(
    res,
    await refreshUserSession(req.cookies?.refresh),
  );
}

export async function logout(req, res) {
  await logoutUserSession(req.cookies?.refresh);
  res
    .clearCookie("access", cookieOptions)
    .clearCookie("refresh", refreshCookieOptions)
    .json({ ok: true });
}
