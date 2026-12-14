import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";

export interface ProductData {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
}

export class Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;

  constructor(data: ProductData) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.category = data.category;
    this.price = data.price;
    this.discountPercentage = data.discountPercentage;
    this.rating = data.rating;
    this.stock = data.stock;
    this.brand = data.brand ?? "Generic";
  }

  getPriceWithDiscount(): number {
    const discountAmount = calculateDiscount(this.price, this.discountPercentage);
    return Number((this.price - discountAmount).toFixed(2));
  }

  getFinalPriceWithTax(): number {
    const discountedPrice = this.getPriceWithDiscount();
    const taxAmount = calculateTax(discountedPrice, this.category);
    return Number((discountedPrice + taxAmount).toFixed(2));
  }

  displayDetails(): void {
    const discountAmount = calculateDiscount(this.price, this.discountPercentage);
    const discountedPrice = this.getPriceWithDiscount();
    const taxAmount = calculateTax(discountedPrice, this.category);
    const finalPrice = this.getFinalPriceWithTax();

    console.log("--------------------------------------------------");
    console.log(`Product #${this.id}: ${this.title} (${this.brand})`);
    console.log(`Category:         ${this.category}`);
    console.log(`Original Price:   $${this.price.toFixed(2)}`);
    console.log(`Discount (${this.discountPercentage}%): -$${discountAmount.toFixed(2)}`);
    console.log(`Discounted Price: $${discountedPrice.toFixed(2)}`);
    console.log(`Tax Amount:       +$${taxAmount.toFixed(2)}`);
    console.log(`Final Price:      $${finalPrice.toFixed(2)}`);
    console.log(`Stock: ${this.stock} | Rating: ${this.rating}/5`);
  }
}
