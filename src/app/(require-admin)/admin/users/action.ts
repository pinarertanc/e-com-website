"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { requireAdmin } from "@/lib/auth0-utils";

const VALID_ROLES = ["USER", "ADMIN"] as const;
export type UserRole = (typeof VALID_ROLES)[number];

export async function updateUserRole(userId: string, role: UserRole) {
  await requireAdmin();

  if (!VALID_ROLES.includes(role)) {
    throw new Error("Invalid user role");
  }

  await db.orm.users
    .where({ _id: userId })
    .update({
      role,
      updatedAt: new Date(),
    });

  revalidatePath("/admin/users");
}