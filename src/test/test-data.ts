import { prisma } from "@/lib/prisma";

async function main() {
 
  const userExist = await prisma.user.findFirst({
  where: {
    name: 'ika',
  }
})

const existingUser = await prisma.user.findUnique({
  where: {
    email: "ika@gmail.com"
  }
})

  if (userExist || existingUser) {
    console.log("User already exists.");
    return;
  } 

  const user = await prisma.user.create({
    data: {
      name: "ika",
      email: "ika@prisma.io",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my first post!",
          published: false,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}
// test the connection and log the results
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
