import { prisma } from "@/lib/prisma";

type ListResult =
    | {
            success: true; 
            data: {
                id: number;
                name: string;
                username: string;
                email: string;
            }[];
      }
    | { success: false; error: string };

const list = async ({ role }: { role: string }): Promise<ListResult> => {
    if (role !== process.env.ROLE_ADMIN) {
        return { success: false, error: "Forbidden: Admins only" };
    }

    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            username: true,
            email: true,
        },
    });

    return { success: true, data: users } as ListResult;
};

export { list };
