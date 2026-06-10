import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify, SignJWT } from "jose";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "stylesphere_session";

type SessionPayload = {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
};

function secret() {
  const value = process.env.JWT_SECRET;
  if (!value) {
    throw new Error("JWT_SECRET is required");
  }
  return new TextEncoder().encode(value);
}

export async function createSession(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
}

export function setSessionCookie(response: NextResponse, token: string) {
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/"
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
}

export async function getSessionFromRequest(request?: NextRequest) {
  const token = request ? request.cookies.get(COOKIE_NAME)?.value : (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  try {
    const verified = await jwtVerify(token, secret());
    return verified.payload as SessionPayload;
  } catch {
    return null;
  }
}

export async function requireUser(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return null;
  }
  return prisma.user.findUnique({
    where: { id: session.id },
    select: { id: true, name: true, email: true, role: true }
  });
}

export async function requireAdmin(request: NextRequest) {
  const user = await requireUser(request);
  return user?.role === "ADMIN" ? user : null;
}
