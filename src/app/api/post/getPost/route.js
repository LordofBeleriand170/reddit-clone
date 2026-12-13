import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { id, username } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Post id missing" }, { status: 400 });
    }

    let currentUserId = null;
    if (username) {
      const currentUser = await prisma.user.findUnique({
        where: { name: username },
        select: { id: true },
      });
      if (currentUser) {
        currentUserId = currentUser.id;
      }
    }

    const post = await prisma.post.findUnique({
      where: { id: id },
      include: {
        user: {
          select: { id: true, name: true, image: true },
        },
        images: true,
        community: {
          select: {
            id: true,
            name: true,
            icon: true,
            banner: true,
            description: true,
            type: true,
            members: true,
            topics: true,
            founderId: true,
            createdAt: true,
          },
        },
        comments: {
          include: {
            user: { select: { id: true, name: true, image: true } },
            replies: {
              include: {
                user: { select: { id: true, name: true, image: true } },
                upvotedBy: { select: { id: true } },
                downvotedBy: { select: { id: true } },
              },
            },
            upvotedBy: { select: { id: true } },
            downvotedBy: { select: { id: true } },
          },
          orderBy: { createdAt: "desc" },
        },
        upvotedBy: { select: { id: true } },
        downvotedBy: { select: { id: true } },
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Post missing" }, { status: 404 });
    }

    const formattedPost = {
      ...post,
      hasUpvoted: currentUserId
        ? post.upvotedBy.some((u) => u.id === currentUserId)
        : false,
      hasDownvoted: currentUserId
        ? post.downvotedBy.some((u) => u.id === currentUserId)
        : false,
      comments: post.comments.map((comment) => ({
        ...comment,
        hasUpvoted: currentUserId
          ? comment.upvotedBy.some((u) => u.id === currentUserId)
          : false,
        hasDownvoted: currentUserId
          ? comment.downvotedBy.some((u) => u.id === currentUserId)
          : false,
        replies: comment.replies.map((reply) => ({
          ...reply,
          hasUpvoted: currentUserId
            ? reply.upvotedBy.some((u) => u.id === currentUserId)
            : false,
          hasDownvoted: currentUserId
            ? reply.downvotedBy.some((u) => u.id === currentUserId)
            : false,
        })),
      })),
    };

    if (currentUserId) {
      await prisma.userHistory
        .upsert({
          where: {
            userId_postId: {
              userId: currentUserId,
              postId: id,
            },
          },
          update: { createdAt: new Date() },
          create: { userId: currentUserId, postId: id },
        })
        .catch((err) => console.error("Background history upsert error:", err));
    }

    return NextResponse.json({ post: formattedPost });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
