import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: "Community ID is required." },
        { status: 400 },
      );
    }

    const updatedCommunity = await prisma.community.update({
      where: { id },
      data: body,
      include: {
        moderators: {
          include: {
            user: {
              select: { id: true, name: true, image: true },
            },
          },
        },
        _count: {
          select: { members: true, posts: true },
        },
      },
    });

    return NextResponse.json(updatedCommunity, { status: 200 });
  } catch (err) {
    console.error("Error updating community:", err);
    return NextResponse.json(
      { error: err.message || "Failed to update community." },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Community ID is required." },
        { status: 400 },
      );
    }

    await prisma.community.delete({
      where: { id },
    });

    return NextResponse.json(
      { success: true, message: "Community deleted successfully." },
      { status: 200 },
    );
  } catch (err) {
    console.error("Error deleting community:", err);
    return NextResponse.json(
      { error: err.message || "Failed to delete community." },
      { status: 500 },
    );
  }
}
