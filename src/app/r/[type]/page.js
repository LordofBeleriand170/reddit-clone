import { prisma } from "@/libs/prisma";
import { notFound } from "next/navigation";
import CommunityClientProvider from "@/components/features/community/CommunityClientProvider";
import Thread from "@/components/features/page/Thread";
import CommunityMissingModel from "@/components/features/community/CommunityMissingComponent";
import MainLayout from "@/components/features/layout/MainLayout";

export default async function CommunityPage({ params }) {
  const resolvedParams = await params;
  const communityName = resolvedParams?.type;

  if (!communityName) notFound();

  const community = await prisma.community.findUnique({
    where: { name: communityName },
    include: {
      members: true,
      posts: {
        include: {
          user: { select: { id: true, name: true, image: true } },
          images: true,
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
          _count: {
            select: { comments: true },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      moderators: {
        include: {
          user: { select: { id: true, name: true, image: true } },
        },
      },
    },
  });

  if (!community) {
    return (
      <MainLayout>
        <CommunityMissingModel />
      </MainLayout>
    );
  }

  const initialData = {
    communityInfo: community,
    posts: community.posts,
    members: community.members,
  };

  return (
    <CommunityClientProvider initialData={initialData}>
      <MainLayout>
        <Thread />
      </MainLayout>
    </CommunityClientProvider>
  );
}
