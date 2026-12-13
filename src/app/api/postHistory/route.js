import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { username, postId } = await req.json();

    if (!username || !postId) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({ where: { name: username } });
    if (!user) {
      return NextResponse.json({ error: "User missing" }, { status: 404 });
    }

    await prisma.userHistory.upsert({
      where: {
        userId_postId: {
          userId: user.id,
          postId: postId,
        },
      },
      update: {
        createdAt: new Date(),
      },
      create: {
        userId: user.id,
        postId: postId,
      },
    });

    const history = await prisma.userHistory.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { post: true },
    });

    return NextResponse.json({
      user: { ...user, history },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
