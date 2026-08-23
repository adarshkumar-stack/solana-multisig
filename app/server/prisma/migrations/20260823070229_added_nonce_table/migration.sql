-- CreateTable
CREATE TABLE "Nonce" (
    "id" INTEGER NOT NULL,
    "nonce" TEXT NOT NULL,

    CONSTRAINT "Nonce_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Nonce_nonce_key" ON "Nonce"("nonce");
