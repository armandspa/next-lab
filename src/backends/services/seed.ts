import { prisma } from "@/backends/lib/prisma";
import bcrypt from "bcrypt";
import chalk from "chalk";

async function main() {
	const admin = await prisma.user.findFirst({
		where: {
			role: "ADMIN",
		},
	});

	if (admin) {
		// console.log("admin alrady exist");
		console.log(
			chalk.green("----------------------------------------------------"),
		);
		console.log(
			chalk.white.bgGreen.bold(
				"user admin has been successfully created",
			),
		);
		console.log(
			chalk.green("----------------------------------------------------"),
		);
		return;
	}

	const password = await bcrypt.hash('admin', 10);

	// return
	await prisma.user.create({
		data: {
			name: "Administrator",
			username: "admin",
			email: "admin@example.com",
			password,
			role: "ADMIN",
		},
	});

	// console.log("user admin has been successfully created");
	console.log(
		chalk.green("----------------------------------------------------"),
	);
	console.log(
		chalk.white.bgBlue.bold("user admin has been successfully created"),
	);
	console.log(
		chalk.green("----------------------------------------------------"),
	);
}

main()
	.catch(console.error)
	.finally(async () => {
		await prisma.$disconnect();
	});
