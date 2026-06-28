 import jwt from "jsonwebtoken";

/**
 * 🔐 CREATE JWT TOKEN
 */
export function createToken(user: any) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    process.env.JWT_SECRET || "super-secret-key",
    {
      expiresIn: "7d",
    }
  );
}

/**
 * 🔓 VERIFY JWT TOKEN
 */
export function verifyToken(token: string) {
  try {
    return jwt.verify(
      token,
      process.env.JWT_SECRET || "super-secret-key"
    );
  } catch (err) {
    return null;
  }
}

/**
 * 👤 CLIENT STORAGE HELPERS (optional fallback)
 */
export function saveUser(user: any) {
  if (typeof window === "undefined") return;
  localStorage.setItem("user", JSON.stringify(user));
}

export function getUser() {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");
  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("user");
}