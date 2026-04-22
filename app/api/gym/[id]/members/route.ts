import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { addMonths, parseISO } from "date-fns";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const members = db.prepare("SELECT * FROM members WHERE gym_id = ?").all(id);
  return NextResponse.json(members);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: gymId } = await params;
  const { name, email, phone, gender, startDate, months } = await request.json();
  
  const id = uuidv4();
  const qr_code = uuidv4();
  
  const start = parseISO(startDate);
  const end = addMonths(start, parseInt(months));
  const endDateStr = end.toISOString().split('T')[0];

  try {
    db.prepare(`
      INSERT INTO members (id, gym_id, name, email, phone, gender, membership_start, membership_end, qr_code)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, gymId, name, email, phone, gender, startDate, endDateStr, qr_code);
    
    const newMember = db.prepare("SELECT * FROM members WHERE id = ?").get(id);
    return NextResponse.json(newMember, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to register member" }, { status: 500 });
  }
}
