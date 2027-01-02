import Link from "next/link";
import { notFound } from "next/navigation";

import { MutedText, PageTitle } from "@/components/typography";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getProductById } from "@/lib/products";
import { requireAdmin } from "@/lib/auth0-utils";
import { ProductSummaryCard } from "@/components/admin/admin-ProductSummaryCard";
import { deleteProductAction } from "./action";

type DeleteProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DeleteProductPage({
  params,
}: DeleteProductPageProps) {
  await requireAdmin();

  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  async function handleDelete(formData: FormData): Promise<void> {
    "use server";
    await deleteProductAction(id, formData);
  }

  const imageCount = product.imageUrls?.length ?? 0;

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <div className="space-y-1">
        <PageTitle>Delete product</PageTitle>
        <MutedText className="text-sm">
          This action permanently removes the product from the database.
        </MutedText>
      </div>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle>Confirm deletion</CardTitle>
          <CardDescription>
            The following product will be deleted. This action cannot be undone.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <ProductSummaryCard product={product} />

          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>The product record will be removed from the database.</li>
            <li>
              {imageCount > 0
                ? `${imageCount} ${imageCount === 1 ? "image" : "images"} will also be deleted from Vercel Blob.`
                : "There are no images associated with this product."}
            </li>
            <li>The Stripe product record will be archived.</li>
            <li>
              If you only want to hide it from the store, uncheck the
              &quot;active&quot; box on the edit page instead of deleting it.
            </li>
          </ul>
        </CardContent>

        <CardFooter className="flex flex-wrap gap-3">
          <form action={handleDelete}>
            <Button type="submit" variant="destructive">
              Permanently delete product
            </Button>
          </form>
          <Button asChild variant="outline">
            <Link href="/admin/products">Cancel, back to catalog</Link>
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}