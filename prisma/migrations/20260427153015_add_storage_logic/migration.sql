-- CreateTable
CREATE TABLE "Armoire" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Tiroir" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "armoireId" TEXT NOT NULL,
    CONSTRAINT "Tiroir_armoireId_fkey" FOREIGN KEY ("armoireId") REFERENCES "Armoire" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Dossier" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "expediteur" TEXT NOT NULL,
    "objet" TEXT NOT NULL,
    "priorite" TEXT NOT NULL DEFAULT 'NORMAL',
    "statut" TEXT NOT NULL DEFAULT 'A_COTER',
    "tiroirId" TEXT,
    "dateCreation" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Dossier_tiroirId_fkey" FOREIGN KEY ("tiroirId") REFERENCES "Tiroir" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Dossier" ("dateCreation", "expediteur", "id", "objet", "priorite", "reference", "statut", "updatedAt") SELECT "dateCreation", "expediteur", "id", "objet", "priorite", "reference", "statut", "updatedAt" FROM "Dossier";
DROP TABLE "Dossier";
ALTER TABLE "new_Dossier" RENAME TO "Dossier";
CREATE UNIQUE INDEX "Dossier_reference_key" ON "Dossier"("reference");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Armoire_code_key" ON "Armoire"("code");
