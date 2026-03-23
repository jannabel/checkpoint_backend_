-- CreateIndex
CREATE INDEX "VisitorsEntries_visitorId_idx" ON "VisitorsEntries"("visitorId");

-- CreateIndex
CREATE INDEX "VisitorsEntries_employeeId_idx" ON "VisitorsEntries"("employeeId");

-- AddForeignKey
ALTER TABLE "VisitorsEntries" ADD CONSTRAINT "VisitorsEntries_visitorId_fkey" FOREIGN KEY ("visitorId") REFERENCES "Visitors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
