export const ENDPOINTS = {
  PRODUCTS: {
    LIST: (params: Record<string, string>) => `/products?${new URLSearchParams(params)}`,
    SEARCH: (query: string) => `/products/search?q=${query}`,
    CATEGORY: (category: string) => `/products/category/${category}`,
    DETAIL: (id: string) => `/products/${id}`,
  },
  CATEGORIES: {
    LIST: '/products/categories',
  },
};
