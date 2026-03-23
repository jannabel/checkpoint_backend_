-- CreateEnum
CREATE TYPE "VisitType" AS ENUM ('MEETING', 'DELIVERY', 'PICKUP', 'INSPECTION', 'AUDIT', 'MAINTENANCE', 'TRAINING', 'OTHER');

-- CreateEnum
CREATE TYPE "LogType" AS ENUM ('IN', 'OUT', 'BREAK');

-- CreateTable
CREATE TABLE "EmployeeLogs" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "employeeId" TEXT NOT NULL,
    "LogType" "LogType" NOT NULL,
    "details" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmployeeLogs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Breaks" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "employeeId" TEXT NOT NULL,
    "details" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Breaks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visitors" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "details" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Visitors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VisitorsEntries" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "visitorId" TEXT NOT NULL,
    "visitpurpose" "VisitType" NOT NULL,
    "employeeId" TEXT NOT NULL,
    "visitDate" TIMESTAMP(3) NOT NULL,
    "details" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VisitorsEntries_pkey" PRIMARY KEY ("id")
);
