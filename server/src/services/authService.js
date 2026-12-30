import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { consumeRefreshSession, issueTokens } from "./tokenService.js";

export class AuthError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const validCredentials = (email, password) =>
  typeof email === "string" &&
  email.includes("@") &&
  typeof password === "string" &&
  password.length >= 8 &&
  password.length <= 72;

const authenticatedResult = async (user) => ({
  user: { email: user.email },
  tokens: await issueTokens(user),
});

export async function registerUser(email, password) {
  if (!validCredentials(email, password))
    throw new AuthError(
      400,
      "Enter an email and a password of 8 to 72 characters",
    );

  const passwordHash = await bcrypt.hash(password, 12);
  let user;
  try {
    user = await User.create({
      email: email.trim().toLowerCase(),
      passwordHash,
    });
  } catch (error) {
    if (error?.code === 11000)
      throw new AuthError(409, "Account already exists");
    throw error;
  }
  return authenticatedResult(user);
}

export async function loginUser(email, password) {
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";
  const user = await User.findOne({ email: normalizedEmail });
  if (
    !user ||
    typeof password !== "string" ||
    !(await bcrypt.compare(password, user.passwordHash))
  )
    throw new AuthError(401, "Wrong email or password");

  return authenticatedResult(user);
}

export async function refreshUserSession(token) {
  const session = await consumeRefreshSession(token);
  const user = session ? await User.findById(session.userId) : null;
  if (!user) throw new AuthError(401, "Please log in");
  return authenticatedResult(user);
}

export async function logoutUserSession(token) {
  await consumeRefreshSession(token);
}
