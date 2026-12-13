import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req, { params }) {
  try {
    const { id: communityId } = await params;
    const { username, userId, role = "MODERATOR" } = await req.json();

    if (!communityId) {
      return NextResponse.json(
        { error: "Community ID is required." },
        { status: 400 },
      );
    }

    let targetUser;

    if (userId) {
      targetUser = await prisma.user.findUnique({ where: { id: userId } });
    } else if (username) {
      targetUser = await prisma.user.findUnique({ where: { name: username } });
    }

    if (!targetUser) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const existingMod = await prisma.communityModerator.findFirst({
      where: {
        communityId,
        userId: targetUser.id,
      },
    });

    if (existingMod) {
      return NextResponse.json(
        { error: "User is already a moderator of this community." },
        { status: 400 },
      );
    }

    const newModerator = await prisma.communityModerator.create({
      data: {
        communityId,
        userId: targetUser.id,
        role,
      },
      include: {
        user: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    return NextResponse.json(newModerator, { status: 201 });
  } catch (err) {
    console.error("Error adding moderator:", err);
    return NextResponse.json(
      { error: err.message || "Failed to add moderator." },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id: communityId } = await params;
    const { userId } = await req.json();

    if (!communityId || !userId) {
      return NextResponse.json(
        { error: "Community ID and User ID are required." },
        { status: 400 },
      );
    }

    await prisma.communityModerator.deleteMany({
      where: {
        communityId,
        userId,
      },
    });

    return NextResponse.json(
      { success: true, message: "Moderator removed successfully." },
      { status: 200 },
    );
  } catch (err) {
    console.error("Error removing moderator:", err);
    return NextResponse.json(
      { error: err.message || "Failed to remove moderator." },
      { status: 500 },
    );
  }
}
