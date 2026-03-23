-- AlterTable
ALTER TABLE "VisitorsEntries" ADD COLUMN     "printedLabel" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "printedLabelDate" TIMESTAMP(3);
