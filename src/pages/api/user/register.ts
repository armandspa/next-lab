import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import { validateUserData } from "@/validation/validation";
import { register } from "@/service/user";

type Data = {
  name: string;
  email: string;
  password: string;
};

export default async function POST(
  req: NextApiRequest & { body: Data },
  res: NextApiResponse,
) {
  try {
    // console.log("Received request body:", req);
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const { name, email, password } = req.body;

    const { error, value } = await validateUserData({ name, email, password });
    //  console.log("Validation result:", { error, value });
    if (error) {
      // console.log("Validation error:", error.details[0].message);
      return res.status(400).json({ error: error.details[0].message });
    }

    // check if user already exists
    const userExist = await prisma.user.findFirst({
      where: {
        name: value.name,
      },
    });

    const emailExist = await prisma.user.findUnique({
      where: {
        email: value.email,
      },
    });

    if (userExist) {
      console.log("User already exists.");
      return res.status(400).json({ error: "User already exists" });
    }

    if (emailExist) {
      console.log("Email already exists.");
      return res.status(400).json({ error: "Email already exists" });
    }

    // const user = {
    //     name: value.name,
    //     email: value.email,
    //     password: value.password, // Replace with actual hashed password logic
    // }

    const user = await register({
      name: value.name,
      email: value.email,
      password: value.password, // Replace with actual hashed password logic
    });
    // console.log("Created user:", user);

    return res.status(200).json({ data: user });
  } catch (err) {
    console.error("database error:", err);
    res.status(500).json({ error: "Database error" });
  }
}
