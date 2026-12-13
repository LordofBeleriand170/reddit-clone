import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function GET() {
  try {
    const communities = await prisma.community.findMany({
      include: {
        moderators: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
        },
        founder: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: {
            members: true,
            posts: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(communities, { status: 200 });
  } catch (err) {
    console.error("Error fetching admin communities:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch communities." },
      { status: 500 },
    );
  }
}
