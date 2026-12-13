import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/libs/prisma";

export async function verifyAdmin() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    throw new Error("UNAUTHORIZED");
  }

  const currentUser = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true, role: true, isBanned: true },
  });

  if (!currentUser || currentUser.isBanned || currentUser.role !== "ADMIN") {
    throw new Error("FORBIDDEN");
  }

  return currentUser;
}
