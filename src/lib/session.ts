import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

/** For use inside API route handlers. Returns a NextResponse to short-circuit
 * with if the caller isn't an authenticated admin, or null if they are. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }
  return null;
}

/** For use inside API route handlers. Returns a NextResponse to short-circuit
 * with if the caller isn't authenticated, or the session if they are. */
export async function requireSession() {
  const session = await auth();
  if (!session?.user) {
    return { session: null, guard: NextResponse.json({ error: "Not signed in." }, { status: 401 }) };
  }
  return { session, guard: null };
}
