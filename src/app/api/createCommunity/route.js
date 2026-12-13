import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { communityData, username } = await req.json();

    if (!communityData || !username) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 },
      );
    }

    const exists = await prisma.community.findUnique({
      where: { name: communityData.community },
    });

    console.log(exists);

    if (exists) {
      return NextResponse.json(
        { error: "Community with that name already exists" },
        { status: 400 },
      );
    }

    const userExists = await prisma.user.findUnique({
      where: { name: username },
    });

    if (!userExists) {
      return NextResponse.json(
        { error: "User with that username doesn't exist" },
        { status: 400 },
      );
    }

    const community = await prisma.community.create({
      data: {
        founderId: userExists.id,
        name: communityData.community,
        description: communityData.description,
        icon: communityData.icon,
        iconName: communityData.iconName,
        banner: communityData.banner,
        bannerName: communityData.bannerName,
        type: communityData.type,
        mature: communityData.mature,
        topics: {
          create: communityData.topics?.map((t) => ({ name: t.name })) || [],
        },
        members: {
          create: [
            {
              user: { connect: { id: userExists.id } },
            },
          ],
        },
        moderators: {
          create: [
            {
              user: { connect: { id: userExists.id } },
              role: "MODERATOR",
            },
          ],
        },
      },
      include: {
        members: { include: { user: true } },
        topics: true,
      },
    });

    return NextResponse.json({
      success: true,
      community,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
