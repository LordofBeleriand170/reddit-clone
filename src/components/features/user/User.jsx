import { prisma } from "@/libs/prisma";
import { notFound } from "next/navigation";
import UserClient from "./UserClient";

const User = async ({ params }) => {
  const resolvedParams = await params;
  const user = decodeURIComponent(resolvedParams?.user || "");

  if (!user) {
    notFound();
  }

  const existingUser = await prisma.user.findUnique({
    where: { name: user },
    select: {
      id: true,
      name: true,
      image: true,
      posts: {
        take: 20,
        orderBy: { createdAt: "desc" },
        include: {
          community: true,
          user: { select: { id: true, name: true, image: true } },
          comments: { select: { id: true } },
          images: true,
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
        },
      },
      comments: {
        take: 20,
        orderBy: { createdAt: "desc" },
        include: {
          post: {
            select: {
              id: true,
              title: true,
              community: true,
              user: { select: { id: true, name: true } },
            },
          },
          user: { select: { id: true, name: true, image: true } },
          replies: {
            include: {
              user: { select: { id: true, name: true, image: true } },
            },
          },
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
        },
      },
      replies: {
        take: 20,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true, image: true } },
          comment: {
            select: {
              id: true,
              post: {
                select: {
                  id: true,
                  title: true,
                  community: true,
                  user: { select: { id: true, name: true } },
                },
              },
              user: { select: { id: true, name: true } },
            },
          },
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
        },
      },
    },
  });

  if (!existingUser) {
    notFound();
  }

  return <UserClient initialUser={existingUser} />;
};

export default User;
