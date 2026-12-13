import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { community, user } = await req.json();

    if (!community) {
      return NextResponse.json(
        { error: "Community name is required" },
        { status: 400 },
      );
    }

    const existingCommunity = await prisma.community.findUnique({
      where: { name: community },
      include: {
        posts: {
          include: {
            user: { select: { name: true, image: true } },
            images: true,
            upvotedBy: true,
            downvotedBy: true,
            comments: true,
          },
        },
        members: true,
        topics: true,
        moderators: {
          include: {
            user: { select: { id: true, name: true, image: true } },
          },
        },
      },
    });

    if (!existingCommunity) {
      return NextResponse.json(
        { error: "Community with that name doesn't exist" },
        { status: 404 },
      );
    }

    let joinedSub = false;

    if (user) {
      const existsUser = await prisma.user.findUnique({
        where: { name: user },
        include: {
          communities: true,
          recentlyVisited: {
            include: {
              community: true,
            },
            orderBy: {
              createdAt: "desc",
            },
          },
        },
      });

      if (!existsUser) {
        return NextResponse.json(
          { error: "User with that name doesn't exist" },
          { status: 404 },
        );
      }

      const membership = await prisma.communityMember.findUnique({
        where: {
          userId_communityId: {
            userId: existsUser.id,
            communityId: existingCommunity.id,
          },
        },
      });

      joinedSub = Boolean(membership);

      await prisma.userRecentlyVisited.deleteMany({
        where: { userId: existsUser.id, communityId: existingCommunity.id },
      });

      await prisma.userRecentlyVisited.create({
        data: {
          userId: existsUser.id,
          communityId: existingCommunity.id,
        },
      });

      const visited = await prisma.userRecentlyVisited.findMany({
        where: { userId: existsUser.id },
        orderBy: { createdAt: "desc" },
        select: { id: true },
      });

      if (visited.length > 5) {
        const idsToDelete = visited.slice(5).map((v) => v.id);
        await prisma.userRecentlyVisited.deleteMany({
          where: { id: { in: idsToDelete } },
        });
      }

      return NextResponse.json({
        status: true,
        community: existingCommunity,
        posts: existingCommunity.posts,
        recentlyVisited: existsUser?.recentlyVisited,
        joinedSub,
      });
    }

    return NextResponse.json({
      status: true,
      community: existingCommunity,
      posts: existingCommunity.posts,
      joinedSub,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
