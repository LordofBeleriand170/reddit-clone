import { prisma } from "@/libs/prisma";
import { notFound } from "next/navigation";
import PostClientProvider from "@/components/features/post/PostClientProvider";
import PostPageComponent from "@/components/features/post/PostPageComponent";
import SimilarCommunity from "@/components/features/community/SimilarCommunity";
import CommunityInfo from "@/components/features/community/CommunityInfo";
import MainLayout from "@/components/features/layout/MainLayout";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function PostPage({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  if (!id) notFound();

  const session = await getServerSession(authOptions);
  const isAuthenticated = !!session;
  const userId = session?.user?.id;

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, image: true } },
      images: true,
      community: {
        select: {
          id: true,
          name: true,
          icon: true,
          banner: true,
          description: true,
          type: true,
          members: true,
          moderators: true,
          topics: true,
          founderId: true,
          createdAt: true,
        },
      },
      comments: {
        include: {
          user: { select: { id: true, name: true, image: true } },
          replies: {
            include: {
              user: { select: { id: true, name: true, image: true } },
              upvotedBy: { select: { id: true } },
              downvotedBy: { select: { id: true } },
            },
          },
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      upvotedBy: { select: { id: true } },
      downvotedBy: { select: { id: true } },
    },
  });

  if (!post) notFound();

  if (userId) {
    try {
      await prisma.userHistory.upsert({
        where: {
          userId_postId: {
            userId,
            postId: id,
          },
        },
        update: { createdAt: new Date() },
        create: { userId, postId: id },
      });
    } catch (err) {
      console.error("Background history upsert error:", err);
    }
  }

  return (
    <PostClientProvider initialPost={post}>
      <MainLayout contentMaxWidth="max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PostPageComponent />
          </div>

          <div className="lg:col-span-1 hidden lg:block">
            <div className="sticky">
              {isAuthenticated ? <SimilarCommunity /> : <CommunityInfo />}
            </div>
          </div>
        </div>
      </MainLayout>
    </PostClientProvider>
  );
}
