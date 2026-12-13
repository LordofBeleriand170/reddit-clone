import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function PATCH(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();

    const updatedCommunity = await prisma.community.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(updatedCommunity);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
