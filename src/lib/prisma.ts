// lib/prisma.ts
import { PrismaClient } from "../../../classeur/app/generated/prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ;

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;