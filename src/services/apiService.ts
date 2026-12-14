import type { ProductData } from "../models/Product.js";
import { ApiError } from "../utils/errorHandler.js";

const API_URL = "https://dummyjson.com/products";

interface ProductsResponse {
  products: ProductData[];
  total: number;
  skip: number;
  limit: number;
}

export async function fetchProducts(limit: number = 3): Promise<ProductData[]> {
  try {
    const response = await fetch(`${API_URL}?limit=${limit}`);

    if (!response.ok) {
      throw new ApiError(
        `Failed to fetch products: ${response.statusText}`,
        response.status
      );
    }

    const data = (await response.json()) as ProductsResponse;
    return data.products;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(`Network error: ${(error as Error).message}`);
  }
}

export async function fetchProductById(id: number): Promise<ProductData> {
  try {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
      throw new ApiError(`Product with ID ${id} not found`, response.status);
    }

    const data = (await response.json()) as ProductData;
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(`Network error: ${(error as Error).message}`);
  }
}
