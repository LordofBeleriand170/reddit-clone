import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    const { username, joined, communityId } = body;

    if (joined === undefined || !username || !communityId) {
      return NextResponse.json({ error: "Data is required" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { name: username },
    });
    if (!existingUser) {
      return NextResponse.json(
        { error: "User with that name doesn't exist" },
        { status: 404 },
      );
    }

    const communityDoc = await prisma.community.findUnique({
      where: { id: communityId },
    });
    if (!communityDoc) {
      return NextResponse.json(
        { error: "Community not found" },
        { status: 404 },
      );
    }

    if (joined) {
      await prisma.communityMember.deleteMany({
        where: {
          userId: existingUser.id,
          communityId: communityDoc.id,
        },
      });
    } else {
      await prisma.communityMember.upsert({
        where: {
          userId_communityId: {
            userId: existingUser.id,
            communityId: communityDoc.id,
          },
        },
        update: {},
        create: {
          userId: existingUser.id,
          communityId: communityDoc.id,
          banned: false,
          notifications: true,
        },
      });
    }

    const updatedUser = await prisma.user.findUnique({
      where: { id: existingUser.id },
      include: { communities: { include: { community: true } } },
    });

    return NextResponse.json({ user: updatedUser });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
