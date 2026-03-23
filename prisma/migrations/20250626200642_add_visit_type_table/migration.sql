/*
  Warnings:

  - You are about to drop the column `visitpurpose` on the `VisitorsEntries` table. All the data in the column will be lost.
  - Added the required column `visitTypeId` to the `VisitorsEntries` table without a default value. This is not possible if the table is not empty.

*/

-- Add visitTypeId column to VisitorsEntries
ALTER TABLE "VisitorsEntries" ADD COLUMN "visitTypeId" TEXT;

-- Update existing records to use 'other-type' as default
UPDATE "VisitorsEntries" SET "visitTypeId" = 'other-type';

-- Make visitTypeId NOT NULL
ALTER TABLE "VisitorsEntries" ALTER COLUMN "visitTypeId" SET NOT NULL;

-- Drop the old visitpurpose column
ALTER TABLE "VisitorsEntries" DROP COLUMN "visitpurpose";

-- DropEnum first to avoid naming conflicts
DROP TYPE "VisitType";

-- CreateTable
CREATE TABLE "VisitType" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VisitType_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VisitType_name_key" ON "VisitType"("name");

-- Insert default visit types
INSERT INTO "VisitType" ("id", "name", "description", "isActive", "updatedAt") VALUES
('meeting-type', 'MEETING', 'General meeting or appointment', true, CURRENT_TIMESTAMP),
('delivery-type', 'DELIVERY', 'Package or item delivery', true, CURRENT_TIMESTAMP),
('pickup-type', 'PICKUP', 'Package or item pickup', true, CURRENT_TIMESTAMP),
('inspection-type', 'INSPECTION', 'Site or equipment inspection', true, CURRENT_TIMESTAMP),
('audit-type', 'AUDIT', 'Audit or compliance check', true, CURRENT_TIMESTAMP),
('maintenance-type', 'MAINTENANCE', 'Maintenance or repair work', true, CURRENT_TIMESTAMP),
('training-type', 'TRAINING', 'Training session', true, CURRENT_TIMESTAMP),
('other-type', 'OTHER', 'Other visit purpose', true, CURRENT_TIMESTAMP);

-- CreateIndex
CREATE INDEX "VisitorsEntries_visitTypeId_idx" ON "VisitorsEntries"("visitTypeId");

-- AddForeignKey
ALTER TABLE "VisitorsEntries" ADD CONSTRAINT "VisitorsEntries_visitTypeId_fkey" FOREIGN KEY ("visitTypeId") REFERENCES "VisitType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
