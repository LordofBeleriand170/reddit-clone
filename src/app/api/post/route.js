import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { postData } = await req.json();

    if (!postData) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { name: postData.username },
    });
    if (!user) {
      return NextResponse.json({ error: "User missing" }, { status: 400 });
    }

    const community = await prisma.community.findUnique({
      where: { name: postData.community },
    });
    if (!community) {
      return NextResponse.json({ error: "Community missing" }, { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        userId: user?.id,
        communityId: community?.id,
        title: postData?.title,
        type: postData?.type,
        text: postData?.text,
        link: postData?.link,
        images: {
          create:
            postData?.images?.map((img) => ({
              image: img?.path,
              imageName: img?.name,
            })) || [],
        },
      },
      include: {
        images: true,
      },
    });

    return NextResponse.json({
      post: {
        id: post.id,
        title: post.text,
        images: post.images,
        createdAt: post.createdAt,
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
