import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { reply, username, commentId } = await req.json();

    if (!reply || !username || !commentId) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({ where: { name: username } });
    if (!user) {
      return NextResponse.json({ error: "User missing" }, { status: 404 });
    }

    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: { post: true },
    });
    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    const newReply = await prisma.reply.create({
      data: {
        userId: user.id,
        postId: comment.postId,
        commentId: comment.id,
        text: reply,
        upvotedBy: { connect: [] },
        downvotedBy: { connect: [] },
      },
      include: {
        user: true,
      },
    });

    return NextResponse.json({ reply: newReply });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
