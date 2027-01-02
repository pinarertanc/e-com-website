"use server";

import { getSessionUser } from "@/lib/auth0-utils";
import {
  findCartItemByUserAndProduct,
  removeCartItemsByIds,
  upsertCartItem,
} from "@/lib/cart";
import { getProductById } from "@/lib/products";
import { AddToCartResult } from "@/types/cart";
import { revalidatePath } from "next/cache";

export async function addToCartAction(
  quantity: number,
  productId: string,
): Promise<AddToCartResult> {
  try {
    const user = await getSessionUser();
    if (!user || !user.sub) {
      return {
        success: false,
        error: "You must be logged in to add items to your cart.",
      };
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return {
        success: false,
        error: "Invalid product quantity.",
      };
    }

    const product = await getProductById(productId);
    if (!product || !product.isActive) {
      return {
        success: false,
        error: "This product is no longer available.",
      };
    }

    if (product.stock < quantity) {
      return {
        success: false,
        error: "Insufficient stock available.",
      };
    }

    const existingItem = await findCartItemByUserAndProduct(
      user.sub,
      productId,
    );

    const finalQuantity = existingItem
      ? existingItem.quantity + quantity
      : quantity;

    if (finalQuantity > product.stock) {
      return {
        success: false,
        error: `Stock limit exceeded. You already have ${existingItem?.quantity} in your cart.`,
      };
    }

    await upsertCartItem({
      userId: user.sub,
      productId,
      quantity: finalQuantity,
      existingProductId: existingItem?._id,
    });

    revalidatePath("/cart");

    return {
      success: true,
      message: "Item added to cart.",
    };
  } catch (error) {
    console.error("AddToCartAction error:", error);
    return {
      success: false,
      error: "An error occurred while adding the item to your cart.",
    };
  }
}

export async function removeFromCartAction(
  cartItemId: string,
): Promise<AddToCartResult> {
  try {
    const user = await getSessionUser();
    if (!user || !user.sub) {
      return {
        success: false,
        error: "You must be logged in to remove items from your cart.",
      };
    }

    if (!cartItemId) {
      return {
        success: false,
        error: "Invalid cart item.",
      };
    }

    await removeCartItemsByIds(user.sub, [cartItemId]);

    revalidatePath("/cart");

    return {
      success: true,
      message: "Item removed from cart.",
    };
  } catch (error) {
    console.error("RemoveFromCartAction error:", error);
    return {
      success: false,
      error: "An error occurred while removing the item from your cart.",
    };
  }
}