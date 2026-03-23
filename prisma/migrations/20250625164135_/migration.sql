-- AlterTable
ALTER TABLE "Visitors" ADD COLUMN     "businessName" TEXT,
ADD COLUMN     "documentId" TEXT,
ADD COLUMN     "email" TEXT;

-- AlterTable
ALTER TABLE "VisitorsEntries" ADD COLUMN     "documentUrl1" TEXT,
ADD COLUMN     "documentUrl2" TEXT,
ADD COLUMN     "signatureImage" TEXT;
