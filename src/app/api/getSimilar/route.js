import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    const { filtered } = body;

    if (!filtered || !Array.isArray(filtered)) {
      return NextResponse.json({ error: "Posts missing" }, { status: 400 });
    }

    const postIds = filtered.map((id) => parseInt(id));

    const posts = await prisma.post.findMany({
      where: { id: { in: postIds } },
      include: {
        user: { select: { name: true, image: true } },
        comments: true,
      },
    });

    return NextResponse.json({ posts });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
