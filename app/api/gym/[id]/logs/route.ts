import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: gymId } = await params;
  const logs = db.prepare(`
    SELECT a.*, m.name 
    FROM attendance a
    JOIN members m ON a.member_id = m.id
    WHERE m.gym_id = ?
    ORDER BY a.check_in_time DESC
    LIMIT 50
  `).all(gymId);
  return NextResponse.json(logs);
}
