import { Product } from "@/types/product";

type ApiResponse<T> = {
  data: T;
};

export async function getProducts(): Promise<Product[]> {
  const response = await fetch("https://v2.api.noroff.dev/online-shop");

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status} `);
  }

  const json: ApiResponse<Product[]> = await response.json();
  return json.data;
}

/**
 * Fetches a single product by its ID.
 *
 * @param id - The ID of the product to fetch.
 * @returns The product, or `null` if no product matches the ID.
 * @throws {Error} If the request fails for any other reason.
 */
export async function getProductById(id: string): Promise<Product | null> {
  const response = await fetch(`https://v2.api.noroff.dev/online-shop/${id}`);

  // The API returns 404 for an unknown ID and 400 for an ID that is not a valid UUID
  if (response.status === 404 || response.status === 400) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch product with id ${id}: ${response.status}`
    );
  }

  const json: ApiResponse<Product> = await response.json();
  return json.data;
}
