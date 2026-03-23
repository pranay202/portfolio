import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Impression from "@/models/Impression";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const { email, path } = await req.json();
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || "unknown";
    const userAgent = headersList.get("user-agent") || "unknown";

    await dbConnect();

    await Impression.create({
      email,
      ipAddress: ip,
      userAgent: userAgent,
      path: path || "/",
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Impression tracking error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
