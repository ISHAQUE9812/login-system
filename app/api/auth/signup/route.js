
import { connectDB } from "@/app/lib/db";
import { handleSignup } from "@/lib/auth";

import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  const body = await req.json();

  // ✅ This line was missing!
  const result = await handleSignup(body);

  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const response = NextResponse.json({ message: result.message }, { status: 201 });
  response.cookies.set("token", result.token, {
    httpOnly: true,
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  return response;
}
