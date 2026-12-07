import axios from 'axios';
import type { ProductsResponse } from '../Types/Product';

const dummyJsonClient = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const getProducts = async (limit = 20): Promise<ProductsResponse> => {
  const response = await dummyJsonClient.get<ProductsResponse>('/products', {
    params: { limit },
  });
  return response.data;
};

export const searchProducts = async (query: string): Promise<ProductsResponse> => {
  const response = await dummyJsonClient.get<ProductsResponse>('/products/search', {
    params: { q: query },
  });
  return response.data;
};

export const getCategories = async (): Promise<string[]> => {
  const response = await dummyJsonClient.get<string[]>('/products/category-list');
  return response.data;
};

export const getProductsByCategory = async (category: string): Promise<ProductsResponse> => {
  const response = await dummyJsonClient.get<ProductsResponse>(
    `/products/category/${encodeURIComponent(category)}`
  );
  return response.data;
};