import { NextResponse } from "next/server";
import admin from "@/lib/firebaseAdmin";
import { getAllTokens, deleteToken } from "@/lib/tokenRepo";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { headers: corsHeaders });
}

export async function POST(req: Request) {
    console.log("🔥 PUSH API HIT");
const tokens = await getAllTokens();

  const body = await req.json();

  console.log(tokens);

  if (!tokens.length) {
    return NextResponse.json({
      error: "No registered devices"
    });
  }

  let dataPayload: Record<string, string> = {};

  // ⭐ COMMAND ROUTING
  if (body.type === "SET_WALLPAPER") {

    dataPayload = {
      type: "SET_WALLPAPER",
      wallpaperId: String(body.wallpaperId),
    };

  } else if (body.type === "SEND_MESSAGE") {

    dataPayload = {
      type: "SEND_MESSAGE",
      message: body.message,
    };

  } 
  else if (body.type === "SET_STATUS") {

    dataPayload = {
        type: "SET_STATUS",
        status: body.status,
    };

}
else if (body.type === "QUOTE") {

    dataPayload = {
        type: "QUOTE",
        quote: body.quote,
    };
}
  else {

    return NextResponse.json(
      { error: "Invalid push type" },
      { status: 400 }
    );
  }

  try {

        const response =
        await admin.messaging().sendEachForMulticast({
            tokens,
            data: dataPayload,
        });

      console.log(response);

      response.responses.forEach(async (resp, idx) => {

  if (!resp.success) {

    const err = resp.error?.code;

    if (
      err === "messaging/registration-token-not-registered" ||
      err === "messaging/invalid-registration-token"
    ) {
      await deleteToken(tokens[idx]);
      console.log("Deleted dead token:", tokens[idx]);
    }
  }
});


    return new NextResponse(
      JSON.stringify({
        success: true,
        sentTo: tokens.length,
        response
      }),
      { headers: corsHeaders }
    );

  } catch (err) {

    console.error(err);

    return NextResponse.json(
      { error: "Push failed" },
      { status: 500 }
    );
  }
}
