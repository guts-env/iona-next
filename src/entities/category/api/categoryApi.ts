import { apiClient, ENDPOINTS } from '@/shared/api';
import { Category } from '../model/types';

export async function getCategories() {
  return apiClient.get<Category[]>(ENDPOINTS.CATEGORIES.LIST);
}
