import React, { createContext, useState, useContext, useEffect } from 'react';
import expenseService from '../services/expenseService';
import { AuthContext } from './AuthContext';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const { token } = useContext(AuthContext) || {};
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) fetchExpenses();
    else setExpenses([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchExpenses = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseService.getExpenses();
      setExpenses(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseService.createExpense(payload);
      setExpenses((prev) => [res.data, ...prev]);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add expense');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteExpense = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await expenseService.deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateExpense = async (id, updates) => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseService.updateExpense(id, updates);
      setExpenses((prev) => prev.map((e) => (e._id === id ? res.data : e)));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  return (
    <ExpenseContext.Provider value={{ expenses, loading, error, fetchExpenses, addExpense, deleteExpense, updateExpense, total }}>
      {children}
    </ExpenseContext.Provider>
  );
};
