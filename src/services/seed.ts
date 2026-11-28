import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import chalk from 'chalk';

async function main() {
	const admin = await prisma.user.findFirst({
		where: {
			role: "ADMIN",
		},
	});

	if (admin) {
		// console.log("admin alrady exist");
		console.log(chalk.red('admin', chalk.underline.bgBlue('alrady exist') + '!'));
		return;
	}

	const password = await bcrypt.hash("admin", 10);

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
	console.log(chalk.white.bgBlue.bold('user admin has been successfully created'));
}

main()
	.catch(console.error)
	.finally(async () => {
		await prisma.$disconnect();
	});
