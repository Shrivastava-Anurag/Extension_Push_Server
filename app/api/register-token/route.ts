import { NextResponse } from "next/server";
import { upsertToken } from "@/lib/tokenRepo";
export const runtime = "nodejs";

export async function POST(req: Request) {

  const { token } = await req.json();

  await upsertToken(token);

  console.log("TOKEN STORED:", token);

  return new NextResponse(
    JSON.stringify({ success: true }),
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }
  );
}


// ⭐ VERY IMPORTANT (handles preflight)
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
