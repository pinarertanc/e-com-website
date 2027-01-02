"use server";

import { revalidatePath } from "next/cache";
import { actionResponse, profileSchema } from "@/lib/validation/form";
import { requireUser } from "@/lib/auth0-utils";
import { updateUserProfile } from "@/lib/users";

export async function updateProfileAction(
  prevState: actionResponse,
  formData: FormData,
): Promise<actionResponse> {
  try {
    const rawData = {
      phone: formData.get("phone") as string,
      city: formData.get("city") as string,
      postalCode: formData.get("postalCode") as string,
      country: formData.get("country") as string,
      line1: formData.get("line1") as string,
    };

    const validationResult = profileSchema.safeParse(rawData);

    if (!validationResult.success) {
      const flattenedErrors = validationResult.error.flatten().fieldErrors;

      return {
        success: false,
        message: null,
        error: "Please fix the errors in the form.",
        errors: flattenedErrors,
      };
    }

    const user = await requireUser();
    if (!user.sub) {
      throw new Error("Auth0 user ID (sub) is missing.");
    }

    await updateUserProfile(user.sub, validationResult.data);

    revalidatePath("/user/settings");
    return {
      success: true,
      message: "Your profile has been updated successfully!",
      error: null,
    };
  } catch (error) {
    console.error("Profile update error:", error);
    return {
      success: false,
      message: null,
      error: "Something went wrong, please try again.",
    };
  }
}