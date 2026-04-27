import { prisma } from "@/lib/prisma";

export const StorageService = {
  // Créer une armoire avec X tiroirs par défaut
  async createArmoire(label: string, code: string, drawerCount: number = 5) {
    return await prisma.armoire.create({
      data: {
        label,
        code,
        tiroirs: {
          create: Array.from({ length: drawerCount }).map((_, i) => ({
            code: `T-${(i + 1).toString().padStart(2, '0')}`,
          })),
        },
      },
    });
  },

  // Récupérer toutes les armoires avec leur taux d'occupation
  async getVaultStatus() {
    const armoires = await prisma.armoire.findMany({
      include: {
        tiroirs: {
          include: {
            _count: { select: { dossiers: true } }
          }
        }
      }
    });

    return armoires.map(arm => {
      const totalDossiers = arm.tiroirs.reduce((acc, t) => acc + t._count.dossiers, 0);
      // On considère une capacité théorique de 50 dossiers par tiroir pour le calcul %
      const capaciteTotale = arm.tiroirs.length * 50; 
      const occupation = Math.round((totalDossiers / capaciteTotale) * 100);

      return {
        id: arm.id,
        label: arm.label,
        code: arm.code,
        occupation: occupation > 100 ? 100 : occupation,
        count: totalDossiers
      };
    });
  }
};