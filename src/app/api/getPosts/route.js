import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { name } = await req.json();
    console.log("NAME: ", name);

    if (!name) {
      return NextResponse.json(
        { error: "Community name required" },
        { status: 400 },
      );
    }

    const communityExists = await prisma.community.findUnique({
      where: {
        name: name,
      },
      include: {
        posts: true,
      },
    });

    if (!communityExists) {
      return NextResponse.json(
        { error: "Community not found" },
        { status: 400 },
      );
    }

    return NextResponse.json({ posts: communityExists?.posts });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
