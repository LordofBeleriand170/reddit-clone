import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { user } = await req.json();

    console.log("USER: ", user);

    if (!user) {
      return NextResponse.json({ error: "User is required" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { name: user },
      include: {
        communities: {
          include: {
            community: true,
          },
        },
        recentlyVisited: {
          include: { community: true },
          orderBy: { createdAt: "desc" },
          take: 5,
        },
        upvotedPosts: true,
        downvotedPosts: true,
        posts: {
          include: {
            community: true,
            user: { select: { id: true, name: true, image: true } },
            comments: true,
            images: true,
            upvotedBy: true,
            downvotedBy: true,
          },
        },
        comments: {
          include: {
            post: { include: { community: true, user: true } },
            user: { select: { id: true, name: true, image: true } },
            replies: {
              include: {
                user: { select: { id: true, name: true, image: true } },
                comment: {
                  include: {
                    post: { include: { community: true, user: true } },
                  },
                },
              },
            },
            upvotedBy: true,
            downvotedBy: true,
          },
          orderBy: { createdAt: "desc" },
        },
        replies: {
          include: {
            user: { select: { id: true, name: true, image: true } },
            comment: {
              include: {
                post: { include: { community: true, user: true } },
                user: true,
              },
            },
            upvotedBy: true,
            downvotedBy: true,
          },
        },
        history: {
          orderBy: {
            createdAt: "desc",
          },
          include: {
            post: {
              include: {
                community: true,
                comments: true,
                images: true,
                upvotedBy: true,
                downvotedBy: true,
              },
            },
          },
        },
      },
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: "User with that name doesn't exist" },
        { status: 404 },
      );
    }

    return NextResponse.json({ user: existingUser });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
