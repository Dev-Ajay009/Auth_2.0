import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import { EncryptJWT, jwtDecrypt } from "jose";
import RefreshSession from "../models/RefreshSession.js";

const { ACCESS_SECRET, REFRESH_SECRET } = process.env;
if (!ACCESS_SECRET || !REFRESH_SECRET)
  throw new Error("Set ACCESS_SECRET and REFRESH_SECRET in .env");

export const accessTokenTtlSeconds =
  process.env.NODE_ENV === "production" ? 15 * 60 : 30;
export const refreshTokenTtlSeconds =
  process.env.NODE_ENV === "production" ? 7 * 24 * 60 * 60 : 60;
const cookieKey = createHash("sha256").update(ACCESS_SECRET).digest();

export const createAccessToken = (user) =>
  new EncryptJWT({ email: user.email })
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setSubject(user.id)
    .setIssuer("auth-server")
    .setAudience("auth-server")
    .setIssuedAt()
    .setExpirationTime(`${accessTokenTtlSeconds}s`)
    .encrypt(cookieKey);

export const readAccessToken = async (token) =>
  (
    await jwtDecrypt(token, cookieKey, {
      issuer: "auth-server",
      audience: "auth-server",
      keyManagementAlgorithms: ["dir"],
      contentEncryptionAlgorithms: ["A256GCM"],
    })
  ).payload;

export async function issueTokens(user) {
  const jti = randomUUID();
  const accessToken = await createAccessToken(user);
  const refreshToken = jwt.sign({ jti }, REFRESH_SECRET, {
    expiresIn: refreshTokenTtlSeconds,
  });
  const refreshExpiresAt = new Date(Date.now() + refreshTokenTtlSeconds * 1000);
  await RefreshSession.create({
    jti,
    userId: user._id,
    expiresAt: refreshExpiresAt,
  });
  return {
    accessToken,
    refreshToken,
    refreshExpiresAt: refreshExpiresAt.toISOString(),
  };
}

function verifyRefreshToken(token) {
  let claims;
  try {
    claims = jwt.verify(token, REFRESH_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return null;
  }
  if (typeof claims === "string" || typeof claims.jti !== "string") return null;
  return claims;
}

export async function consumeRefreshSession(token) {
  const claims = verifyRefreshToken(token);
  if (!claims) return null;
  return RefreshSession.findOneAndDelete({
    jti: claims.jti,
    expiresAt: { $gt: new Date() },
  });
}

export async function getRefreshSessionExpiry(token) {
  const claims = verifyRefreshToken(token);
  if (!claims) return null;
  const session = await RefreshSession.findOne({
    jti: claims.jti,
    expiresAt: { $gt: new Date() },
  })
    .select("expiresAt")
    .lean();
  return session?.expiresAt.toISOString() ?? null;
}
