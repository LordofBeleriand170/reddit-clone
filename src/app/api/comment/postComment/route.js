import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    const { comment, username, post } = body;

    if (!comment)
      return NextResponse.json({ error: "Comment missing" }, { status: 400 });
    if (!username)
      return NextResponse.json({ error: "Username missing" }, { status: 400 });
    if (!post)
      return NextResponse.json({ error: "Post ID missing" }, { status: 400 });

    const user = await prisma.user.findUnique({
      where: { name: username },
    });
    if (!user)
      return NextResponse.json({ error: "User not found" }, { status: 400 });

    const postExists = await prisma.post.findUnique({
      where: { id: parseInt(post.id) },
    });
    if (!postExists)
      return NextResponse.json({ error: "Post not found" }, { status: 404 });

    const createdComment = await prisma.comment.create({
      data: {
        text: comment,
        user: { connect: { id: user.id } },
        post: { connect: { id: postExists.id } },
      },
    });

    return NextResponse.json({
      comment: {
        id: createdComment.id,
        text: createdComment.text,
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
