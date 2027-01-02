ALTER TABLE "Ticket"
ADD COLUMN "sourceMessageId" TEXT;

CREATE UNIQUE INDEX "Ticket_sourceMessageId_key"
ON "Ticket"("sourceMessageId");
