import { NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";

export async function POST(req) {
  try {
    const { search, community, type } = await req.json();
    const term = search?.toLowerCase() || "";

    let data = [];
    let communitiesExists = null;

    if (community && !community.startsWith("user_")) {
      communitiesExists = await prisma.community.findUnique({
        where: { name: community },
        include: {
          posts: {
            include: {
              user: true,
              community: true,
              images: true,
              upvotedBy: true,
              downvotedBy: true,
              comments: {
                include: {
                  user: true,
                  upvotedBy: true,
                  downvotedBy: true,
                  post: {
                    include: {
                      community: true,
                      comments: true,
                      upvotedBy: true,
                      downvotedBy: true,
                    },
                  },
                },
              },
            },
          },
        },
      });

      if (!communitiesExists) {
        return NextResponse.json({ data: [], communitiesExists: null });
      }

      if (type === "posts" || !type) {
        data = communitiesExists.posts.filter(
          (p) =>
            p.title?.toLowerCase().includes(term) ||
            p.text?.toLowerCase().includes(term),
        );
      }
      return NextResponse.json({ data, communitiesExists });
    }

    if (community && community.startsWith("user_")) {
      const username = community.replace("user_", "");
      data = await prisma.post.findMany({
        where: {
          user: { name: { equals: username, mode: "insensitive" } },
          OR: [
            { title: { contains: term, mode: "insensitive" } },
            { text: { contains: term, mode: "insensitive" } },
          ],
        },
        include: {
          user: true,
          community: true,
          images: true,
          upvotedBy: true,
          downvotedBy: true,
          comments: {
            include: {
              user: true,
              upvotedBy: true,
              downvotedBy: true,
              post: {
                include: {
                  community: true,
                  comments: true,
                  upvotedBy: true,
                  downvotedBy: true,
                },
              },
            },
          },
        },
      });
      return NextResponse.json({ data, communitiesExists: null });
    }

    if (type === "posts") {
      data = await prisma.post.findMany({
        where: {
          OR: [
            { title: { contains: term, mode: "insensitive" } },
            { text: { contains: term, mode: "insensitive" } },
          ],
        },
        include: {
          user: true,
          community: true,
          images: true,
          upvotedBy: true,
          downvotedBy: true,
          comments: {
            include: {
              user: true,
              upvotedBy: true,
              downvotedBy: true,
              post: {
                include: {
                  community: true,
                  comments: true,
                  upvotedBy: true,
                  downvotedBy: true,
                },
              },
            },
          },
        },
      });
    } else if (type === "communities") {
      data = await prisma.community.findMany({
        where: { name: { contains: term, mode: "insensitive" } },
      });
    } else if (type === "people") {
      data = await prisma.user.findMany({
        where: { name: { contains: term, mode: "insensitive" } },
      });
    } else if (type === "comments") {
      data = await prisma.comment.findMany({
        where: {
          OR: [
            { text: { contains: term, mode: "insensitive" } },
            { user: { name: { contains: term, mode: "insensitive" } } },
          ],
        },
        include: {
          user: true,
          upvotedBy: true,
          downvotedBy: true,
          post: {
            include: {
              community: true,
              comments: true,
              upvotedBy: true,
              downvotedBy: true,
            },
          },
        },
      });
    }

    communitiesExists = await prisma.community.findMany({
      where: { name: { contains: term, mode: "insensitive" } },
    });

    return NextResponse.json({ data, communitiesExists });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
