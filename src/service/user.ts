import { prisma } from "@/lib/prisma";

export async function register({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) {
  const result = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password, // Replace with actual hashed password logic
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  return result;
}
