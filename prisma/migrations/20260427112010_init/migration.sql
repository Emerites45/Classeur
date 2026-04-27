-- CreateTable
CREATE TABLE "Dossier" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "expediteur" TEXT NOT NULL,
    "objet" TEXT NOT NULL,
    "priorite" TEXT NOT NULL DEFAULT 'NORMAL',
    "statut" TEXT NOT NULL DEFAULT 'A_COTER',
    "dateCreation" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Dossier_reference_key" ON "Dossier"("reference");
