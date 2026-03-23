-- CreateEnum
CREATE TYPE "SalaryType" AS ENUM ('HOURLY', 'BIWEEKLY');

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "accountNumber" TEXT,
ADD COLUMN     "baseSalary" DOUBLE PRECISION,
ADD COLUMN     "payrate" DOUBLE PRECISION,
ADD COLUMN     "salary_type" "SalaryType",
ALTER COLUMN "id" SET DEFAULT '',
ALTER COLUMN "updatedAt" DROP NOT NULL,
ALTER COLUMN "updatedAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "EmployeePayments" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "EndDate" TIMESTAMP(3) NOT NULL,
    "hoursWorked" DOUBLE PRECISION NOT NULL,
    "payrate" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "EmployeePayments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "EmployeePayments" ADD CONSTRAINT "EmployeePayments_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
