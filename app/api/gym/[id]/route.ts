import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const gym = db.prepare("SELECT * FROM gyms WHERE id = ?").get(id);
  
  if (!gym) {
    return NextResponse.json({ error: "Gym not found" }, { status: 404 });
  }
  
  return NextResponse.json(gym);
}
