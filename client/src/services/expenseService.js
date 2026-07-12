import api from './api';

const createExpense = (payload) => api.post('/expenses', payload);
const getExpenses = () => api.get('/expenses');
const updateExpense = (id, payload) => api.put(`/expenses/${id}`, payload);
const deleteExpense = (id) => api.delete(`/expenses/${id}`);

export default { createExpense, getExpenses, updateExpense, deleteExpense };
