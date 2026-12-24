import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { getSessionUser } from "@/lib/auth0-utils";
import { getCartItemsByUserId } from "@/lib/cart";
import { z } from "zod";
import { db } from "@/prisma/db";

const checkoutSchema = z.object({
  cartItemIds: z.array(z.string().min(1)).min(1),
});

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user || !user.sub) {
      return NextResponse.json(
        { error: "Oturum açmanız gerekiyor." },
        { status: 401 },
      );
    }

    const dbUser = await db.orm.users.where({ auth0_id: user.sub }).first();
    if (!dbUser) {
      return NextResponse.json(
        { error: "Kullanıcı veritabanı kaydı bulunamadı." },
        { status: 404 },
      );
    }
    const mongoUserId = String(dbUser._id);

    const headersList = await headers();
    const origin = headersList.get("origin") || process.env.NEXT_PUBLIC_APP_URL;

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid cart item IDs" },
        { status: 400 },
      );
    }

    const selectedCartItemIds = parsed.data.cartItemIds;

    const userCartItems = await getCartItemsByUserId(user.sub);
    const itemsToPay = userCartItems.filter((item) =>
      selectedCartItemIds.includes(item.id),
    );

    if (itemsToPay.length === 0) {
      return NextResponse.json(
        { error: "Seçilen ürünler sepetinizde bulunamadı." },
        { status: 400 },
      );
    }

    for (const item of itemsToPay) {
      if (!item.product.stripePriceId) {
        return NextResponse.json(
          {
            error: `"${item.product.name}" ürünü için Stripe fiyat tanımı eksik.`,
          },
          { status: 400 },
        );
      }
      if (item.product.stock < item.quantity) {
        return NextResponse.json(
          { error: `"${item.product.name}" için yeterli stok kalmadı.` },
          { status: 400 },
        );
      }
    }

    if (!dbUser.line1 || !dbUser.city || !dbUser.postalCode || !dbUser.country) {
      return NextResponse.json(
        {
          error:
            "Lütfen ödeme yapmadan önce profilinizden teslimat adresinizi tamamlayın.",
        },
        { status: 400 },
      );
    }

    const session = await stripe.checkout.sessions.create({
      line_items: itemsToPay.map((item) => ({
        price: item.product.stripePriceId!,
        quantity: item.quantity,
      })),
      mode: "payment",
      cancel_url: `${origin}/checkout/`,
      success_url: `${origin}/user/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        userId: mongoUserId,
        cartItemIds: JSON.stringify(selectedCartItemIds),
        address: JSON.stringify({
          line1: dbUser.line1,
          city: dbUser.city,
          postalCode: dbUser.postalCode,
          country: dbUser.country,
        }),
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Checkout session URL oluşturulamadı." },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout route error:", err);
    const message =
      err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.";
    const statusCode =
      typeof err === "object" &&
      err !== null &&
      "statusCode" in err &&
      typeof err.statusCode === "number"
        ? err.statusCode
        : 500;

    return NextResponse.json({ error: message }, { status: statusCode });
  }
    }