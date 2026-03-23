-- CreateTable
CREATE TABLE "NDA" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "url" TEXT,
    "isActive" BOOLEAN NOT NULL,

    CONSTRAINT "NDA_pkey" PRIMARY KEY ("id")
);
