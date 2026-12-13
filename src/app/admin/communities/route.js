import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function GET() {
  try {
    const communities = await prisma.community.findMany({
      include: {
        moderators: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
        _count: {
          select: { members: true, posts: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(communities);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
