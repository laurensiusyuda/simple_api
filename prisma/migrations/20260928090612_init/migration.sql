/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `UserRole` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `User` DROP FOREIGN KEY `User_user_role_id_fkey`;

-- DropIndex
DROP INDEX `User_user_role_id_fkey` ON `User`;

-- AlterTable
ALTER TABLE `User` MODIFY `user_role_id` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `UserRole_name_key` ON `UserRole`(`name`);

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_user_role_id_fkey` FOREIGN KEY (`user_role_id`) REFERENCES `UserRole`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
