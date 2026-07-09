import api from './axios';

export async function fetchCategories() {
  const res = await api.get('/categories');
  return res.data?.data || res.data;
}

export async function createCategory(payload: { name: string; color?: string }) {
  const res = await api.post('/categories', payload);
  return res.data?.data || res.data;
}

export async function deleteCategory(id: number) {
  const res = await api.delete(`/categories/${id}`);
  return res.data?.data || res.data;
}

export async function updateCategory(id: number, payload: { name?: string; color?: string }) {
  const res = await api.put(`/categories/${id}`, payload);
  return res.data?.data || res.data;
}
