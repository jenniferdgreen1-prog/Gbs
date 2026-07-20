/*
  Warnings:

  - You are about to drop the column `childName` on the `ProgressLog` table. All the data in the column will be lost.
  - Added the required column `childId` to the `ProgressLog` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "Child" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Child_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ProgressLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "routineId" TEXT,
    "childId" TEXT NOT NULL,
    "behavior" TEXT NOT NULL,
    "antecedent" TEXT,
    "consequence" TEXT,
    "rating" INTEGER,
    "notes" TEXT,
    "loggedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProgressLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProgressLog_routineId_fkey" FOREIGN KEY ("routineId") REFERENCES "Routine" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "ProgressLog_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_ProgressLog" ("antecedent", "behavior", "consequence", "id", "loggedAt", "notes", "rating", "routineId", "userId") SELECT "antecedent", "behavior", "consequence", "id", "loggedAt", "notes", "rating", "routineId", "userId" FROM "ProgressLog";
DROP TABLE "ProgressLog";
ALTER TABLE "new_ProgressLog" RENAME TO "ProgressLog";
CREATE TABLE "new_Reminder" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "routineId" TEXT,
    "childId" TEXT,
    "title" TEXT NOT NULL,
    "notes" TEXT,
    "scheduleType" TEXT NOT NULL DEFAULT 'once',
    "scheduledAt" DATETIME NOT NULL,
    "daysOfWeek" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastCompletedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Reminder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Reminder_routineId_fkey" FOREIGN KEY ("routineId") REFERENCES "Routine" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Reminder_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Reminder" ("createdAt", "daysOfWeek", "id", "isActive", "lastCompletedAt", "notes", "routineId", "scheduleType", "scheduledAt", "title", "userId") SELECT "createdAt", "daysOfWeek", "id", "isActive", "lastCompletedAt", "notes", "routineId", "scheduleType", "scheduledAt", "title", "userId" FROM "Reminder";
DROP TABLE "Reminder";
ALTER TABLE "new_Reminder" RENAME TO "Reminder";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
