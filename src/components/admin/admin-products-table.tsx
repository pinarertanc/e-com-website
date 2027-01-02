import Image from "next/image";
import Link from "next/link";

import { BodyText, MutedText } from "@/components/typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllProducts } from "@/lib/products";
import { Currency, formatPrice } from "@/types/currency";
import {
  AgeGroup,
  formatCategoryLabel,
  formatAgeGroupLabel,
  type ProductCategory,
} from "@/types/product";

export async function AdminProductsTable() {
  const products = await getAllProducts();

  if (products.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-12 text-center">
        <BodyText>No products yet</BodyText>
        <MutedText className="mt-1 text-sm">
          Create your first product to see it listed here.
        </MutedText>
        <Button asChild className="mt-4">
          <Link href="/admin/products/new">Create product</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Age Group</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div className="relative size-10 overflow-hidden rounded-md bg-muted">
                  {product.imageUrls[0] ? (
                    <Image
                      src={product.imageUrls[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                      loading="eager"
                    />
                  ) : null}
                </div>
              </TableCell>
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>
                {formatCategoryLabel(product.category as ProductCategory)}
              </TableCell>
              <TableCell>
                {formatAgeGroupLabel(product.ageGroup as AgeGroup)}
              </TableCell>
              <TableCell>
                {formatPrice(product.priceCents, product.currency as Currency)}
              </TableCell>
              <TableCell>{product.stock}</TableCell>
              <TableCell>
                <Badge variant={product.isActive ? "default" : "secondary"}>
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/products/${product.id}/edit`}>
                      Edit
                    </Link>
                  </Button>
                  <Button asChild variant="destructive" size="sm">
                    <Link href={`/admin/products/${product.id}/delete`}>
                      Delete
                    </Link>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}