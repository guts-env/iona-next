import { apiClient, ENDPOINTS } from '@/shared/api';

export async function getProducts(params: Record<string, string>) {
  return apiClient.get(ENDPOINTS.PRODUCTS.LIST(params));
}

export async function searchProducts(query: string) {
  return apiClient.get(ENDPOINTS.PRODUCTS.SEARCH(query));
}

export async function getProductsByCategory(category: string) {
  return apiClient.get(ENDPOINTS.PRODUCTS.CATEGORY(category));
}
