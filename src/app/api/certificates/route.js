import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Certificate from "@/models/Certificate";

export async function GET() {
  try {
    await connectToDatabase();
    const certificates = await Certificate.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: certificates });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
