import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  const body = await req.json();
  const { identifier } = body;

  console.log("dsaasdsa");
  try {
    if (!identifier) {
      return NextResponse.json(
        { error: "Identifier missing" },
        { status: 400 },
      );
    }

    const isEmail = identifier.includes("@");

    let userExists;

    if (isEmail) {
      userExists = await prisma.user.findUnique({
        where: { email: identifier },
      });
    } else {
      userExists = await prisma.user.findUnique({
        where: { name: identifier },
      });
    }

    if (!userExists) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Password reset initiated successfully" },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
