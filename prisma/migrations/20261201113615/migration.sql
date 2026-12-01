-- AlterTable
ALTER TABLE `users` MODIFY `role` VARCHAR(5) NOT NULL DEFAULT 'USER';

-- CreateIndex
CREATE FULLTEXT INDEX `articles_title_idx` ON `articles`(`title`);
