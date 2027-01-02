import { Currency } from "./currency";

export enum ProductCategory {
  STROLLERS_AND_CARRIERS = "STROLLERS_AND_CARRIERS",
  CLOTHING_AND_SHOES = "CLOTHING_AND_SHOES",
  NURSERY_AND_FURNITURE = "NURSERY_AND_FURNITURE",
  FEEDING_AND_CARE = "FEEDING_AND_CARE",
  TOYS_AND_BOOKS = "TOYS_AND_BOOKS",
  MATERNITY_AND_MOM = "MATERNITY_AND_MOM",
  OTHER = "OTHER",
}

export enum ProductCondition {
  NEW = "NEW",
  LIKE_NEW = "LIKE_NEW",
  USED = "USED",
}

export enum AgeGroup {
  NEWBORN = "NEWBORN",
  BABY_3_12M = "BABY_3_12M",
  TODDLER_1_3Y = "TODDLER_1_3Y",
  KIDS_3_6Y = "KIDS_3_6Y",
  KIDS_6_12Y = "KIDS_6_12Y",
  MATERNITY = "MATERNITY",
}

export enum ProductSort {
  NAME_ASC = "name_asc",
  NAME_DESC = "name_desc",
  PRICE_ASC = "price_asc",
  PRICE_DESC = "price_desc",
}

export const PRODUCT_CATEGORY_OPTIONS: {
  value: ProductCategory;
  label: string;
}[] = [
  {
    value: ProductCategory.STROLLERS_AND_CARRIERS,
    label: "Strollers & Car Seats",
  },
  {
    value: ProductCategory.CLOTHING_AND_SHOES,
    label: "Clothing, Shoes & Rompers",
  },
  {
    value: ProductCategory.NURSERY_AND_FURNITURE,
    label: "Nursery & Cribs",
  },
  { value: ProductCategory.FEEDING_AND_CARE, label: "Feeding & Care" },
  { value: ProductCategory.TOYS_AND_BOOKS, label: "Toys & Educational Sets" },
  { value: ProductCategory.MATERNITY_AND_MOM, label: "Maternity & Mom" },
  { value: ProductCategory.OTHER, label: "Other" },
];

export const CATEGORY_FILTER_OPTIONS: {
  value: ProductCategory | "all";
  label: string;
}[] = [{ value: "all", label: "All Categories" }, ...PRODUCT_CATEGORY_OPTIONS];

export const CONDITION_OPTIONS: {
  value: ProductCondition;
  label: string;
  description: string;
}[] = [
  {
    value: ProductCondition.NEW,
    label: "New / With Tags",
    description: "Never used, with tags or in original packaging",
  },
  {
    value: ProductCondition.LIKE_NEW,
    label: "Like New",
    description: "Barely used, spotless, and in perfect condition",
  },
  {
    value: ProductCondition.USED,
    label: "Used",
    description: "Shows signs of use, clean and fully functional",
  },
];

export const CONDITION_FILTER_OPTIONS: {
  value: ProductCondition | "all";
  label: string;
}[] = [
  { value: "all", label: "All Conditions" },
  ...CONDITION_OPTIONS.map(({ value, label }) => ({ value, label })),
];

export const AGE_GROUP_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: AgeGroup.NEWBORN, label: "Newborn (0–3 Months)" },
  { value: AgeGroup.BABY_3_12M, label: "Baby (3–12 Months)" },
  { value: AgeGroup.TODDLER_1_3Y, label: "Toddler (1–3 Years)" },
  { value: AgeGroup.KIDS_3_6Y, label: "Preschool (3–6 Years)" },
  { value: AgeGroup.KIDS_6_12Y, label: "Kids (6–12 Years)" },
  { value: AgeGroup.MATERNITY, label: "Maternity / Mom" },
];

export const AGE_GROUP_FILTER_OPTIONS: {
  value: AgeGroup | "all";
  label: string;
}[] = [{ value: "all", label: "All Age Groups" }, ...AGE_GROUP_OPTIONS];

export const PRODUCT_SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: ProductSort.NAME_ASC, label: "Name (A–Z)" },
  { value: ProductSort.NAME_DESC, label: "Name (Z–A)" },
  { value: ProductSort.PRICE_ASC, label: "Price (Low to High)" },
  { value: ProductSort.PRICE_DESC, label: "Price (High to Low)" },
];

export function isCategory(value: string): value is ProductCategory {
  return Object.values(ProductCategory).includes(value as ProductCategory);
}

export function isProductCondition(value: string): value is ProductCondition {
  return Object.values(ProductCondition).includes(value as ProductCondition);
}

export function isAgeGroup(value: string): value is AgeGroup {
  return Object.values(AgeGroup).includes(value as AgeGroup);
}

export function isProductSort(value: string): value is ProductSort {
  return Object.values(ProductSort).includes(value as ProductSort);
}

export function formatCategoryLabel(category: ProductCategory): string {
  const option = PRODUCT_CATEGORY_OPTIONS.find(
    (item) => item.value === category,
  );
  return option?.label ?? category;
}

export function formatConditionLabel(condition: ProductCondition): string {
  const option = CONDITION_OPTIONS.find((item) => item.value === condition);
  return option?.label ?? condition;
}

export function formatAgeGroupLabel(ageGroup: AgeGroup): string {
  const option = AGE_GROUP_OPTIONS.find((item) => item.value === ageGroup);
  return option?.label ?? ageGroup;
}

export type Product = {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  condition: ProductCondition;
  priceCents: number;
  currency: Currency;
  stock: number;
  ageGroup?: AgeGroup | undefined;
  imageUrls: readonly string[];
  isActive: boolean;
  sellerId: string;
  stripePriceId: string;
  stripeProductId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ProductActionState = {
  error: string | null;
  success?: boolean;
};

export type EditProductFormProps = {
  product: Product;
};

export type UpdateProductState = {
  error?: string;
  success?: boolean;
  message?: string;
  values?: Awaited<ReturnType<typeof parseFormValues>>;
  fieldErrors?: ReturnType<typeof flattenFieldErrors>;
};

export type CreateProductFormValues = {
  name: string;
  description: string;
  price: string;
  currency: Currency;
  category: ProductCategory;
  stock: string;
  isActive: boolean;
  condition: ProductCondition;
  ageGroup: AgeGroup;
  sellerId: string;
  productId: string;
};

export async function parseFormValues(
  formData: FormData,
): Promise<CreateProductFormValues> {
  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    price: String(formData.get("price") ?? ""),
    currency: String(formData.get("currency") ?? "") as Currency,
    category: String(formData.get("category") ?? "") as ProductCategory,
    stock: String(formData.get("stock") ?? ""),
    isActive: formData.get("isActive") === "on",
    condition: String(formData.get("condition") ?? "") as ProductCondition,
    ageGroup: String(formData.get("ageGroup") ?? "") as AgeGroup,
    sellerId: String(formData.get("sellerId") ?? ""),
    productId: String(formData.get("productId") ?? ""),
  };
}

export type CreateProductFieldErrors = Partial<
  Record<keyof CreateProductFormValues | "images", string>
>;

export type CreateProductState =
  | { success: true; productId: string }
  | {
      success: false;
      message: string;
      values?: CreateProductFormValues;
      fieldErrors?: CreateProductFieldErrors;
    };

export function flattenFieldErrors(
  fieldErrors: Record<string, string[] | undefined>,
): CreateProductFieldErrors {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([key, messages]) => [
      key,
      messages?.[0] ?? "",
    ]),
  ) as CreateProductFieldErrors;
}