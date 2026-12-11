-- CreateEnum
CREATE TYPE "MessageReason" AS ENUM ('GENERAL_ENQUIRY', 'PRAYER_REQUEST', 'BRANCH_INFORMATION', 'EVENTS', 'CHARITY', 'TESTIMONY', 'OTHER');

-- AlterTable
ALTER TABLE "contact_messages" ADD COLUMN     "archived_at" TIMESTAMPTZ(3),
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "phone" VARCHAR(32),
ADD COLUMN     "privacy_accepted_at" TIMESTAMPTZ(3),
ADD COLUMN     "read_at" TIMESTAMPTZ(3),
ADD COLUMN     "reason" "MessageReason" NOT NULL DEFAULT 'GENERAL_ENQUIRY';

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "capacity" INTEGER,
ADD COLUMN     "registration_closes_at" TIMESTAMPTZ(3);

-- AlterTable
ALTER TABLE "registrations" ADD COLUMN     "cancelled_at" TIMESTAMPTZ(3),
ADD COLUMN     "cancelled_by_id" UUID,
ADD COLUMN     "notes" TEXT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "must_change_password" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "contact_messages_reason_status_submitted_at_idx" ON "contact_messages"("reason", "status", "submitted_at");

-- CreateIndex
CREATE INDEX "registrations_event_id_status_idx" ON "registrations"("event_id", "status");

-- CreateIndex
CREATE INDEX "registrations_status_registration_date_idx" ON "registrations"("status", "registration_date");

-- AddForeignKey
ALTER TABLE "registrations" ADD CONSTRAINT "registrations_cancelled_by_id_fkey" FOREIGN KEY ("cancelled_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
