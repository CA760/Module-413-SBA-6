import { Product } from "./models/Product.js";
import { fetchProducts, fetchProductById } from "./services/apiService.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { handleError } from "./utils/errorHandler.js";

async function main(): Promise<void> {
  console.log("Fetching 3 products from DummyJSON API...\n");

  try {
    // 1. Fetch 3 products and instantiate Product class objects
    const productDataList = await fetchProducts(3);
    const products = productDataList.map((data) => new Product(data));

    products.forEach((product) => {
      product.displayDetails();

      const tax = calculateTax(product.getPriceWithDiscount(), product.category);
      console.log(`Verified Tax (${product.category}): $${tax.toFixed(2)}`);
    });

    // 2. Fetch a groceries item (ID 16: Apple) to demonstrate the 3% grocery tax rate
    console.log("\nFetching grocery item (ID 16) to verify 3% grocery tax...");
    const groceryData = await fetchProductById(16);
    const groceryProduct = new Product(groceryData);
    groceryProduct.displayDetails();

    // 3. Demonstrate custom error handling with a non-existent product ID
    console.log("\nTesting error handling with non-existent product ID 99999...");
    await fetchProductById(99999);
  } catch (error) {
    handleError(error);
  }
}

main();
