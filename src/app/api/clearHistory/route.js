import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { user } = await req.json();

    if (!user) {
      return NextResponse.json({ error: "User missing" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { name: user },
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: "User with that username doesn't exist" },
        { status: 400 },
      );
    }

    await prisma.userHistory.deleteMany({
      where: { userId: existingUser.id },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: existingUser.id,
        username: existingUser.name,
        email: existingUser.email,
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
