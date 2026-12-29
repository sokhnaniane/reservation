-- CreateTable
CREATE TABLE "Booking" (
    "id" SERIAL NOT NULL,
    "service" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "heure" TEXT NOT NULL,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Booking_service_date_heure_key" ON "Booking"("service", "date", "heure");
