import { ValidationError } from "./errorHandler.js";

export function calculateDiscount(price: number, discountPercentage: number): number {
  if (
    !Number.isFinite(price) ||
    !Number.isFinite(discountPercentage) ||
    price < 0 ||
    discountPercentage < 0 ||
    discountPercentage > 100
  ) {
    throw new ValidationError(
      "Price must be non-negative and discount must be between 0 and 100."
    );
  }

  const discountAmount = price * (discountPercentage / 100);
  return Number(discountAmount.toFixed(2));
}
