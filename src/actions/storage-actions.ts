"use server";

import { StorageService } from "@/services/storage.service";
import { revalidatePath } from "next/cache";

export async function createArmoireAction(formData: FormData) {
  const label = formData.get("label") as string;
  const code = formData.get("code") as string;
  const drawerCount = parseInt(formData.get("drawers") as string) || 5;

  if (!label || !code) return { error: "Données manquantes" };

  await StorageService.createArmoire(label, code, drawerCount);
  
  revalidatePath("/dashboard"); // Pour mettre à jour VaultStatus
  return { success: true };
}