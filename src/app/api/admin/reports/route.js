import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/libs/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const reports = await prisma.report.findMany({
      where: { status: "PENDING" },
      include: {
        reporter: { select: { id: true, name: true, image: true } },
        community: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(reports, { status: 200 });
  } catch (err) {
    console.error("Error fetching reports:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch reports." },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const reporter = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });

    if (!reporter) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const { targetType, targetId, communityId, reason } = await req.json();

    if (!targetType || !targetId || !reason) {
      return NextResponse.json(
        { error: "Target type, target ID, and reason are required." },
        { status: 400 },
      );
    }

    const report = await prisma.report.create({
      data: {
        reporterId: reporter.id,
        targetType, 
        targetId: String(targetId),
        communityId: communityId || null,
        reason,
        status: "PENDING",
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch (err) {
    console.error("Error submitting report:", err);
    return NextResponse.json(
      { error: err.message || "Failed to submit report." },
      { status: 500 },
    );
  }
}

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reportId, status, deleteContent } = await req.json();

    if (!reportId || !status) {
      return NextResponse.json(
        { error: "Report ID and resolution status are required." },
        { status: 400 },
      );
    }

    const report = await prisma.report.findUnique({
      where: { id: reportId },
    });

    if (!report) {
      return NextResponse.json({ error: "Report not found." }, { status: 404 });
    }

    if (deleteContent) {
      if (report.targetType === "POST") {
        await prisma.post
          .delete({ where: { id: report.targetId } })
          .catch(() => null);
      } else if (report.targetType === "COMMENT") {
        await prisma.comment
          .delete({ where: { id: report.targetId } })
          .catch(() => null);
      }
    }

    const updatedReport = await prisma.report.update({
      where: { id: reportId },
      data: { status },
    });

    return NextResponse.json(updatedReport, { status: 200 });
  } catch (err) {
    console.error("Error updating report status:", err);
    return NextResponse.json(
      { error: err.message || "Failed to update report status." },
      { status: 500 },
    );
  }
}
