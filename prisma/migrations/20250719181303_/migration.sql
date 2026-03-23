/*
  Warnings:

  - Added the required column `ndaId` to the `VisitorsEntries` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Visitors" ADD COLUMN     "nDAId" TEXT;

-- AlterTable
ALTER TABLE "VisitorsEntries" ADD COLUMN     "ndaId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Visitors" ADD CONSTRAINT "Visitors_nDAId_fkey" FOREIGN KEY ("nDAId") REFERENCES "NDA"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VisitorsEntries" ADD CONSTRAINT "VisitorsEntries_ndaId_fkey" FOREIGN KEY ("ndaId") REFERENCES "NDA"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
