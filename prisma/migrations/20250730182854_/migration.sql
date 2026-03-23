-- CreateTable
CREATE TABLE "WalletRegistration" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "serialNumber" TEXT NOT NULL,
    "deviceLibraryIdentifier" TEXT NOT NULL,
    "pushToken" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WalletRegistration_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WalletRegistration_deviceLibraryIdentifier_serialNumber_key" ON "WalletRegistration"("deviceLibraryIdentifier", "serialNumber");
