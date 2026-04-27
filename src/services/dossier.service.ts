import { prisma } from "@/lib/prisma";

export const DossierService = {
  
  async getAll() {
    return await prisma.dossier.findMany({
      // MODIFICATION : On inclut les infos de rangement pour l'affichage
      include: {
        tiroir: {
          include: { armoire: true }
        }
      },
      orderBy: { dateCreation: 'desc' }
    });
  },

  async countAll() {
    return await prisma.dossier.count();
  },

  async create(data: { reference: string; expediteur: string; objet: string; priorite: string }) {
    return await prisma.dossier.create({
      data: {
        ...data,
        statut: "A_COTER",
      },
    });
  },

  // NOUVELLE MÉTHODE : Pour classer physiquement un dossier
  async assignToStorage(dossierId: string, tiroirId: string) {
    return await prisma.dossier.update({
      where: { id: dossierId },
      data: {
        tiroirId: tiroirId,
        statut: "CLASSE" // On change le statut automatiquement
      }
    });
  },

  async getStats() {
    const [total, urgents, enCours, archives] = await Promise.all([
      prisma.dossier.count(),
      prisma.dossier.count({ where: { priorite: "URGENT" } }),
      prisma.dossier.count({ where: { statut: "A_COTER" } }),
      // NOUVEAU STATUT : Nombre de dossiers rangés en armoire
      prisma.dossier.count({ where: { statut: "CLASSE" } }),
    ]);

    return { total, urgents, enCours, archives };
  }
};