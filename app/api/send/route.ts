import { NextResponse } from "next/server";
import admin from "@/lib/firebaseAdmin";
import { tokens } from "@/lib/tokenStore";

export async function POST(req: Request) {

  const { title, body } = await req.json();

  if (!tokens.size) {
    return NextResponse.json({
      error: "No tokens registered"
    });
  }

  try {

    const response =
      await admin.messaging().sendEachForMulticast({
        tokens: [...tokens],
        notification: { title, body },
      });

    return NextResponse.json({
      success: true,
      response,
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });

  } catch (err) {

    console.error(err);

    return NextResponse.json(
      { error: "Push failed" },
      { status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
       },
    );
  }
}
