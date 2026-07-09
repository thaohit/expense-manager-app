import api from './axios';

export async function fetchExpenses(params?: Record<string, any>) {
  const res = await api.get('/expenses', { params });
  return res.data?.data || res.data;
}

export async function createExpense(payload: any) {
  const res = await api.post('/expenses', payload);
  return res.data?.data || res.data;
}

export async function updateExpense(id: number, payload: any) {
  const res = await api.put(`/expenses/${id}`, payload);
  return res.data?.data || res.data;
}

export async function deleteExpense(id: number) {
  const res = await api.delete(`/expenses/${id}`);
  return res.data?.data || res.data;
}
