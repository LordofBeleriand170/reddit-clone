import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { search } = await req.json();

    if (!search) {
      return NextResponse.json({ error: "No data sent" }, { status: 400 });
    }

    const communityExists = await prisma.community.findMany({
      where: {
        name: { contains: search, mode: "insensitive" },
      },
      include: {
        posts: true,
        members: true,
      },
    });

    return NextResponse.json({ communityExists });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
