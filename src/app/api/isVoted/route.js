import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { user, post, location } = await req.json();

    if (!user) {
      return NextResponse.json({ error: "User is required" }, { status: 400 });
    }
    if (!post?.id) {
      return NextResponse.json(
        { error: "Post ID is required" },
        { status: 400 },
      );
    }
    const existingUser = await prisma.user.findUnique({
      where: { name: user },
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: "User with that name doesn't exist" },
        { status: 404 },
      );
    }

    let upvoted;
    let downvoted;

    if (location === "reply") {
      upvoted = await prisma.reply.findFirst({
        where: {
          id: post.id,
          upvotedBy: { some: { id: existingUser.id } },
        },
      });

      downvoted = await prisma.reply.findFirst({
        where: {
          id: post.id,
          downvotedBy: { some: { id: existingUser.id } },
        },
      });
    } else if (location === "comment") {
      upvoted = await prisma.comment.findFirst({
        where: {
          id: post.id,
          upvotedBy: { some: { id: existingUser.id } },
        },
      });

      downvoted = await prisma.comment.findFirst({
        where: {
          id: post.id,
          downvotedBy: { some: { id: existingUser.id } },
        },
      });
    } else {
      upvoted = await prisma.post.findFirst({
        where: {
          id: post.id,
          upvotedBy: { some: { id: existingUser.id } },
        },
      });

      downvoted = await prisma.post.findFirst({
        where: {
          id: post.id,
          downvotedBy: { some: { id: existingUser.id } },
        },
      });
    }

    return NextResponse.json({
      username: existingUser.name,
      upvoted: Boolean(upvoted),
      downvoted: Boolean(downvoted),
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
