import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { type, id, username } = await req.json();

    console.log("TYPE,ID,USERNAME: ", type, id, username);

    if (!type || !id || !username) {
      return NextResponse.json(
        { error: "Type, id, and user are required" },
        { status: 400 },
      );
    }

    const reply = await prisma.reply.findUnique({
      where: { id: id },
      include: { upvotedBy: true, downvotedBy: true },
    });

    if (!reply) {
      return NextResponse.json({ error: "Reply not found" }, { status: 404 });
    }

    const user = await prisma.user.findUnique({
      where: { name: username },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const hasUpvoted = reply.upvotedBy.some((u) => u.id === user.id);

    const hasDownvoted = reply.downvotedBy.some((u) => u.id === user.id);

    if (!hasUpvoted && !hasDownvoted) {
      if (type === "upvote") {
        await prisma.reply.update({
          where: { id: id },
          data: { upvotedBy: { connect: { id: user.id } } },
        });
      } else {
        await prisma.reply.update({
          where: { id: id },
          data: { downvotedBy: { connect: { id: user.id } } },
        });
      }
    } else if (hasUpvoted && type === "downvote") {
      await prisma.reply.update({
        where: { id: id },
        data: {
          upvotedBy: { disconnect: { id: user.id } },
          downvotedBy: { connect: { id: user.id } },
        },
      });
    } else if (hasDownvoted && type === "upvote") {
      await prisma.reply.update({
        where: { id: id },
        data: {
          downvotedBy: { disconnect: { id: user.id } },
          upvotedBy: { connect: { id: user.id } },
        },
      });
    } else if (hasUpvoted && type === "upvote") {
      console.log("HERE");
      await prisma.reply.update({
        where: { id: id },
        data: { upvotedBy: { disconnect: { id: user.id } } },
      });
    } else if (hasDownvoted && type === "downvote") {
      await prisma.reply.update({
        where: { id: id },
        data: { downvotedBy: { disconnect: { id: user.id } } },
      });
    }

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
