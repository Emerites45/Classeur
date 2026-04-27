"use server";

import { DossierService } from "@/services/dossier.service";
import { revalidatePath } from "next/cache";
export async function createDossierAction(formData: FormData) {
  // 1. Calcul de la référence automatique
  const year = new Date().getFullYear();
  const count = await DossierService.countAll(); // Une petite méthode à ajouter au service
  const sequence = (count + 1).toString().padStart(3, '0');
  const autoReference = `${year}-ORD-${sequence}`;

  const data = {
    reference: autoReference,
    expediteur: formData.get("expediteur") as string,
    objet: formData.get("objet") as string,
    priorite: (formData.get("priorite") as string) || "NORMAL",
  };

  // 2. Validation
  if (!data.expediteur || !data.objet) {
    return { error: "Veuillez remplir tous les champs." };
  }

  try {
    await DossierService.create(data);
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: "Erreur lors de la création du dossier." };
  }
}