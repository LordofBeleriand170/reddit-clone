import { prisma } from "@/libs/prisma";
import SearchClientProvider from "@/components/features/search/SearchClientProvider";
import SearchPageComponent from "@/components/features/search/SearchPageComponent";
import MainLayout from "@/components/features/layout/MainLayout";

export default async function SearchPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const searchQuery = resolvedParams?.q || "";
  const typeQuery = resolvedParams?.type || "posts";
  const sortQuery = resolvedParams?.sort || "best";

  let results = [];
  let communities = [];

  if (searchQuery) {
    if (typeQuery === "posts" || typeQuery === "media") {
      results = await prisma.post.findMany({
        where: {
          OR: [
            { title: { contains: searchQuery, mode: "insensitive" } },
            { text: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        include: {
          user: { select: { id: true, name: true, image: true } },
          images: true,
          community: true,
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
        },
        orderBy:
          sortQuery === "top"
            ? { upvotedBy: { _count: "desc" } }
            : { createdAt: "desc" },
        take: 20,
      });
    } else if (typeQuery === "communities") {
      communities = await prisma.community.findMany({
        where: {
          name: { contains: searchQuery, mode: "insensitive" },
        },
        take: 20,
      });
    } else if (typeQuery === "people") {
      results = await prisma.user.findMany({
        where: {
          name: { contains: searchQuery, mode: "insensitive" },
        },
        select: { id: true, name: true, image: true },
        take: 20,
      });
    } else if (typeQuery === "comments") {
      results = await prisma.comment.findMany({
        where: {
          OR: [
            { text: { contains: searchQuery, mode: "insensitive" } },
            { user: { name: { contains: searchQuery, mode: "insensitive" } } },
          ],
        },
        include: {
          user: { select: { id: true, name: true, image: true } },
          upvotedBy: { select: { id: true } },
          downvotedBy: { select: { id: true } },
          post: {
            include: { community: true },
          },
        },
        orderBy:
          sortQuery === "top"
            ? { upvotedBy: { _count: "desc" } }
            : { createdAt: "desc" },
        take: 20,
      });
    }
  }

  const matchingCommunities = await prisma.community.findMany({
    where: { name: { contains: searchQuery, mode: "insensitive" } },
    take: 5,
  });

  const initialData = {
    results: typeQuery !== "communities" ? results : [],
    communities: typeQuery === "communities" ? results : matchingCommunities,
  };

  return (
    <SearchClientProvider initialData={initialData}>
      <MainLayout contentMaxWidth="max-w-[1200px]">
        <main id="page" className="flex min-h-screen">
          <SearchPageComponent />
        </main>
      </MainLayout>
    </SearchClientProvider>
  );
}
