import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 },
      );
    }

    const sender = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, name: true, isBanned: true },
    });

    if (!sender) {
      return NextResponse.json(
        { error: "Sender user profile not found." },
        { status: 404 },
      );
    }

    if (sender.isBanned) {
      return NextResponse.json(
        { error: "Your account is currently banned from sending messages." },
        { status: 403 },
      );
    }

    const { to, subject, message } = await req.json();

    if (!to || !subject || !message) {
      return NextResponse.json(
        { error: "Recipient, subject, and message body are required." },
        { status: 400 },
      );
    }

    const cleanTo = to.trim();

    if (cleanTo.toLowerCase().startsWith("r/")) {
      const communityName = cleanTo.slice(2).trim();

      const community = await prisma.community.findUnique({
        where: { name: communityName },
        select: { id: true, name: true, isArchived: true },
      });

      if (!community) {
        return NextResponse.json(
          { error: `Community r/${communityName} does not exist.` },
          { status: 404 },
        );
      }

      if (community.isArchived) {
        return NextResponse.json(
          {
            error: `Community r/${communityName} is archived and cannot receive modmail.`,
          },
          { status: 400 },
        );
      }

      const newModmail = await prisma.message.create({
        data: {
          senderId: sender.id,
          communityId: community.id,
          subject: subject.trim(),
          body: message.trim(),
        },
      });

      return NextResponse.json({ success: true, message: newModmail });
    }

    const targetUsername = cleanTo.toLowerCase().startsWith("u/")
      ? cleanTo.slice(2).trim()
      : cleanTo;

    const recipientUser = await prisma.user.findUnique({
      where: { name: targetUsername },
      select: { id: true, name: true, isBanned: true },
    });

    if (!recipientUser) {
      return NextResponse.json(
        { error: `User u/${targetUsername} does not exist.` },
        { status: 404 },
      );
    }

    if (recipientUser.id === sender.id) {
      return NextResponse.json(
        { error: "You cannot send a private message to yourself." },
        { status: 400 },
      );
    }

    const newDirectMessage = await prisma.message.create({
      data: {
        senderId: sender.id,
        recipientId: recipientUser.id,
        subject: subject.trim(),
        body: message.trim(),
      },
    });

    return NextResponse.json({ success: true, message: newDirectMessage });
  } catch (err) {
    console.error("Error creating message:", err);
    return NextResponse.json(
      { error: err.message || "Failed to process message." },
      { status: 500 },
    );
  }
}
