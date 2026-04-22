import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: gymId } = await params;
  
  const totalMembers: any = db.prepare("SELECT COUNT(*) as count FROM members WHERE gym_id = ?").get(gymId);
  const activeMembers: any = db.prepare("SELECT COUNT(*) as count FROM members WHERE gym_id = ? AND status = 'active'").get(gymId);
  const checkinsToday: any = db.prepare(`
    SELECT COUNT(*) as count FROM attendance a
    JOIN members m ON a.member_id = m.id
    WHERE m.gym_id = ? AND date(a.check_in_time) = date('now')
  `).get(gymId);

  // Daily attendance for chart
  const dailyStats = db.prepare(`
    SELECT date(check_in_time) as date, COUNT(*) as count 
    FROM attendance a
    JOIN members m ON a.member_id = m.id
    WHERE m.gym_id = ?
    GROUP BY date(check_in_time)
    ORDER BY date DESC
    LIMIT 7
  `).all(gymId);

  return NextResponse.json({
    totalMembers: totalMembers.count,
    activeMembers: activeMembers.count,
    checkinsToday: checkinsToday.count,
    dailyStats: dailyStats.reverse()
  });
}
