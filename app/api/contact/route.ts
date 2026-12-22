import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const ntfyEndpoint = process.env.NTFY_TOPIC_URL;

  if (!ntfyEndpoint) {
    return NextResponse.json(
      { error: "NTFY_TOPIC_URL not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.text();

    const response = await fetch(ntfyEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Title: "Demande site Storido",
        Priority: "default",
        Tags: "email,house"
      },
      body
    });

    if (!response.ok) {
      throw new Error(`ntfy returned ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Echec de l'envoi." },
      { status: 500 }
    );
  }
}
