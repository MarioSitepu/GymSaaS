import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { isAfter, parseISO } from "date-fns";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: gymId } = await params;
  const { qrCode } = await request.json();

  const member: any = db.prepare("SELECT * FROM members WHERE qr_code = ? AND gym_id = ?")
    .get(qrCode, gymId);

  if (!member) {
    return NextResponse.json({ error: "Invalid QR Code or member not found for this gym" }, { status: 404 });
  }

  const now = new Date();
  const expiry = parseISO(member.membership_end);
  
  if (isAfter(now, expiry)) {
    return NextResponse.json({ error: "Membership expired", member }, { status: 403 });
  }

  const attendanceId = uuidv4();
  db.prepare("INSERT INTO attendance (id, member_id) VALUES (?, ?)").run(attendanceId, member.id);

  return NextResponse.json({ message: "Check-in successful", member });
}
