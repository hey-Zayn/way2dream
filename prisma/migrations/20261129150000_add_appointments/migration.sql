-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'NON_BINARY', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "MaritalStatus" AS ENUM ('SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "PreferredContact" AS ENUM ('PHONE', 'WHATSAPP', 'EMAIL');

-- CreateEnum
CREATE TYPE "ConsultationType" AS ENUM ('IN_PERSON', 'PHONE', 'VIDEO');

-- CreateEnum
CREATE TYPE "AppointmentPlan" AS ENUM ('CONSULTATION', 'COMPLETE_FILE', 'PREMIUM');

-- CreateEnum
CREATE TYPE "AppointmentStatus" AS ENUM ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');

-- CreateTable
CREATE TABLE "Appointment" (
    "id" TEXT NOT NULL,
    "referenceCode" VARCHAR(10) NOT NULL,
    "fullName" VARCHAR(80) NOT NULL,
    "fatherName" VARCHAR(80) NOT NULL,
    "dateOfBirth" DATE NOT NULL,
    "gender" "Gender" NOT NULL,
    "maritalStatus" "MaritalStatus" NOT NULL,
    "city" VARCHAR(60) NOT NULL,
    "cnicEnc" VARCHAR(300),
    "cnicLast4" CHAR(4),
    "passportNumberEnc" VARCHAR(300),
    "passportLast4" CHAR(4),
    "passportExpiry" DATE,
    "email" VARCHAR(254) NOT NULL,
    "phone" VARCHAR(16) NOT NULL,
    "whatsapp" VARCHAR(16),
    "preferredContact" "PreferredContact" NOT NULL,
    "destinationCountry" VARCHAR(80) NOT NULL,
    "visaType" VARCHAR(80) NOT NULL,
    "travelPurpose" VARCHAR(500),
    "plannedTravelDate" DATE,
    "travelers" INTEGER NOT NULL,
    "occupation" VARCHAR(80) NOT NULL,
    "employer" VARCHAR(120),
    "incomeRange" VARCHAR(30) NOT NULL,
    "previousTravel" VARCHAR(500),
    "hasRefusal" BOOLEAN NOT NULL,
    "refusalDetails" VARCHAR(1000),
    "consultationType" "ConsultationType" NOT NULL,
    "office" VARCHAR(100),
    "planId" "AppointmentPlan" NOT NULL,
    "appointmentDate" DATE NOT NULL,
    "timeSlot" CHAR(5) NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "notes" VARCHAR(1000),
    "consentAt" TIMESTAMP(3) NOT NULL,
    "status" "AppointmentStatus" NOT NULL DEFAULT 'PENDING',
    "adminNotifiedAt" TIMESTAMP(3),
    "confirmationSentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_referenceCode_key" ON "Appointment"("referenceCode");

-- CreateIndex
CREATE INDEX "Appointment_startsAt_idx" ON "Appointment"("startsAt");

-- CreateIndex
CREATE INDEX "Appointment_status_idx" ON "Appointment"("status");

-- CreateIndex
CREATE INDEX "Appointment_email_idx" ON "Appointment"("email");

-- CreateIndex
CREATE INDEX "Appointment_createdAt_idx" ON "Appointment"("createdAt");

CREATE UNIQUE INDEX "Appointment_startsAt_active_key" ON "Appointment" ("startsAt") WHERE "status" <> 'CANCELLED';
