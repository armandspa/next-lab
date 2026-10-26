import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function POST(req: NextApiRequest, res: NextApiResponse) {
  try {
    console.log("Received request body:", req);
    if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
    // return
    const { name, email } = req.body;

    // check if user already exists
    const userExist = await prisma.user.findFirst({
      where: {
        name: name,
        email: email
      },
    });

    if (userExist) {
      console.log("User already exists.");
      return res.status(400).json({ error: "User already exists" });
    }

    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
      },
    });
    console.log("Created user:", user);

    res.status(200).json({ data: user });
  } catch (err) {
    console.error("❌ Database error:", err);
    res.status(500).json({ error: "Database error" });
  }
}
