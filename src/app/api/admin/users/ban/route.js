import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAdmin } from "@/lib/adminGuard";

export async function POST(req) {
  try {
    const admin = await verifyAdmin();
    const { userId, isBanned, banReason } = await req.json();

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isBanned, banReason: isBanned ? banReason : null },
    });

    await prisma.auditLog.create({
      data: {
        adminId: admin.id,
        action: isBanned ? "BAN_USER" : "UNBAN_USER",
        details: `User ${userId} was ${isBanned ? "banned" : "unbanned"}. Reason: ${banReason || "N/A"}`,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
