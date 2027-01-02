import {
  ProductCategory,
  ProductCondition,
  AgeGroup,
  ProductSort,
  isCategory,
  isProductCondition,
  isAgeGroup,
  isProductSort,
  formatCategoryLabel,
  formatConditionLabel,
  formatAgeGroupLabel,
  parseFormValues,
  flattenFieldErrors,
} from "./product";

describe("product", () => {
  describe("isCategory", () => {
    it("should return true for supported product categories", () => {
      expect(isCategory("STROLLERS_AND_CARRIERS")).toBe(true);
      expect(isCategory("CLOTHING_AND_SHOES")).toBe(true);
      expect(isCategory("NURSERY_AND_FURNITURE")).toBe(true);
      expect(isCategory("FEEDING_AND_CARE")).toBe(true);
      expect(isCategory("TOYS_AND_BOOKS")).toBe(true);
      expect(isCategory("MATERNITY_AND_MOM")).toBe(true);
      expect(isCategory("OTHER")).toBe(true);
    });

    it("should return false for unsupported product categories", () => {
      expect(isCategory("stroller_and_carriers")).toBe(false);
      expect(isCategory("clothing_and_shoes")).toBe(false);
      expect(isCategory("nursery_and_furniture")).toBe(false);
      expect(isCategory("feeding_and_care")).toBe(false);
      expect(isCategory("toys_and_books")).toBe(false);
      expect(isCategory("maternity_and_mom")).toBe(false);
      expect(isCategory("other")).toBe(false);
      expect(isCategory("")).toBe(false);
      expect(isCategory("UNKNOWN")).toBe(false);
    });
  });

  describe("isProductCondition", () => {
    it("should return true for supported product condition", () => {
      expect(isProductCondition("NEW")).toBe(true);
      expect(isProductCondition("LIKE_NEW")).toBe(true);
      expect(isProductCondition("USED")).toBe(true);
    });

    it("should return false for unsupported product condition", () => {
      expect(isProductCondition("new")).toBe(false);
      expect(isProductCondition("like_new")).toBe(false);
      expect(isProductCondition("used")).toBe(false);
      expect(isProductCondition("")).toBe(false);
      expect(isProductCondition("UNKNOWN")).toBe(false);
    });
  });

  describe("isAgeGroup", () => {
    it("should return true for supported age group", () => {
      expect(isAgeGroup("NEWBORN")).toBe(true);
      expect(isAgeGroup("BABY_3_12M")).toBe(true);
      expect(isAgeGroup("TODDLER_1_3Y")).toBe(true);
      expect(isAgeGroup("KIDS_3_6Y")).toBe(true);
      expect(isAgeGroup("KIDS_6_12Y")).toBe(true);
      expect(isAgeGroup("MATERNITY")).toBe(true);
    });

    it("should return false for unsupported age group", () => {
      expect(isAgeGroup("newborn")).toBe(false);
      expect(isAgeGroup("baby_3_12m")).toBe(false);
      expect(isAgeGroup("toddler_1_3y")).toBe(false);
      expect(isAgeGroup("kids_3_6y")).toBe(false);
      expect(isAgeGroup("kids_6_12y")).toBe(false);
      expect(isAgeGroup("maternity")).toBe(false);
      expect(isAgeGroup("")).toBe(false);
      expect(isAgeGroup("UNKNOWN")).toBe(false);
    });
  });

  describe("formatCategoryLabel", () => {
    it("should return the label for valid product categories", () => {
      expect(formatCategoryLabel(ProductCategory.STROLLERS_AND_CARRIERS)).toBe(
        "Strollers & Car Seats",
      );
      expect(formatCategoryLabel(ProductCategory.CLOTHING_AND_SHOES)).toBe(
        "Clothing, Shoes & Rompers",
      );
      expect(formatCategoryLabel(ProductCategory.NURSERY_AND_FURNITURE)).toBe(
        "Nursery & Cribs",
      );
      expect(formatCategoryLabel(ProductCategory.FEEDING_AND_CARE)).toBe(
        "Feeding & Care",
      );
      expect(formatCategoryLabel(ProductCategory.TOYS_AND_BOOKS)).toBe(
        "Toys & Educational Sets",
      );
      expect(formatCategoryLabel(ProductCategory.MATERNITY_AND_MOM)).toBe(
        "Maternity & Mom",
      );
      expect(formatCategoryLabel(ProductCategory.OTHER)).toBe("Other");
    });

    it("should return the category itself when no matching option is found", () => {
      expect(formatCategoryLabel("UNKNOWN" as ProductCategory)).toBe("UNKNOWN");
    });
  });

  describe("formatConditionLabel", () => {
    it("should return the label for valid product conditions", () => {
     expect(formatConditionLabel(ProductCondition.NEW)).toBe("New / With Tags");
      expect(formatConditionLabel(ProductCondition.LIKE_NEW)).toBe("Like New");
      expect(formatConditionLabel(ProductCondition.USED)).toBe("Used");
    });

    it("should return the condition itself when no matching option is found", () => {
      expect(formatConditionLabel("UNKNOWN" as ProductCondition)).toBe(
        "UNKNOWN",
      );
    });
  });

  describe("formatAgeGroupLabel", () => {
    it("should return the label for valid age groups", () => {
      expect(formatAgeGroupLabel(AgeGroup.NEWBORN)).toBe("Newborn (0–3 Months)");
      expect(formatAgeGroupLabel(AgeGroup.BABY_3_12M)).toBe("Baby (3–12 Months)");
      expect(formatAgeGroupLabel(AgeGroup.TODDLER_1_3Y)).toBe(
        "Toddler (1–3 Years)",
      );
      expect(formatAgeGroupLabel(AgeGroup.KIDS_3_6Y)).toBe(
        "Preschool (3–6 Years)",
      );
      expect(formatAgeGroupLabel(AgeGroup.KIDS_6_12Y)).toBe("Kids (6–12 Years)");
      expect(formatAgeGroupLabel(AgeGroup.MATERNITY)).toBe("Maternity / Mom");
    });

    it("should return the age group itself when no matching option is found", () => {
      expect(formatAgeGroupLabel("UNKNOWN" as AgeGroup)).toBe("UNKNOWN");
    });
  });

  describe("parseFormValues", () => {
    it("should parse all fields from a populated FormData", async () => {
      const formData = new FormData();
      formData.append("name", "Stroller");
      formData.append("description", "Lightly used");
      formData.append("price", "1500.00");
      formData.append("currency", "USD");
      formData.append("category", ProductCategory.STROLLERS_AND_CARRIERS);
      formData.append("stock", "2");
      formData.append("isActive", "on");
      formData.append("condition", ProductCondition.LIKE_NEW);
      formData.append("ageGroup", AgeGroup.BABY_3_12M);
      formData.append("sellerId", "seller-1");
      formData.append("productId", "prod-1");

      const result = await parseFormValues(formData);

      expect(result).toEqual({
        name: "Stroller",
        description: "Lightly used",
        price: "1500.00",
        currency: "USD",
        category: ProductCategory.STROLLERS_AND_CARRIERS,
        stock: "2",
        isActive: true,
        condition: ProductCondition.LIKE_NEW,
        ageGroup: AgeGroup.BABY_3_12M,
        sellerId: "seller-1",
        productId: "prod-1",
      });
    });

    it("should return empty strings and isActive false for empty FormData", async () => {
      const formData = new FormData();
      const result = await parseFormValues(formData);

      expect(result).toEqual({
        name: "",
        description: "",
        price: "",
        currency: "",
        category: "",
        stock: "",
        isActive: false,
        condition: "",
        ageGroup: "",
        sellerId: "",
        productId: "",
      });
    });

    it('should set isActive to false when value is not "on"', async () => {
      const formData = new FormData();
      formData.append("isActive", "true");

      const result = await parseFormValues(formData);

      expect(result.isActive).toBe(false);
    });
  });

  describe("flattenFieldErrors", () => {
    it("should keep only the first error message for each field and default missing ones to empty string", () => {
      const result = flattenFieldErrors({
        name: ["Required field", "Must be at least 3 characters"],
        price: undefined,
        stock: [],
      });

      expect(result).toEqual({
        name: "Required field",
        price: "",
        stock: "",
      });
    });
  });
});