import React, { useContext, useMemo } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const Dashboard = () => {
  const { expenses, addExpense, deleteExpense, total } = useContext(ExpenseContext);
  const { user } = useContext(AuthContext);

  const handleAdd = async (payload) => {
    try {
      await addExpense(payload);
    } catch (err) {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
    } catch (err) {}
  };

  // Calculate stats
  const expenseCount = expenses?.length || 0;
  const avgExpense = expenseCount > 0 ? (total / expenseCount).toFixed(2) : 0;
  const monthExpenses = expenses?.filter(
    (e) => new Date(e.date).getMonth() === new Date().getMonth()
  ).length || 0;

  // Get recent expense
  const recentExpense = expenses?.[0];

  // Group expenses by category
  const dataByCategory = useMemo(() => {
    if (!expenses || expenses.length === 0) return [];
    
    const categoriesMap = expenses.reduce((acc, expense) => {
      const cat = expense.category || 'Other';
      const amt = Number(expense.amount) || 0;
      acc[cat] = (acc[cat] || 0) + amt;
      return acc;
    }, {});

    return Object.keys(categoriesMap).map((cat) => ({
      name: cat,
      value: Number(categoriesMap[cat].toFixed(2)),
    }));
  }, [expenses]);

  const CATEGORY_COLORS = {
    Food: '#FF6B6B',
    Transport: '#4ECDC4',
    Entertainment: '#FFE66D',
    Utilities: '#95E1D3',
    Health: '#F38181',
    Shopping: '#AA96DA',
    Other: '#FCBAD3',
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="app-main">
        <nav className="navbar">
          <div>
            <h2 className="navbar-title">Dashboard</h2>
          </div>
          <div className="navbar-actions">
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              Good morning, {user?.name?.split(' ')[0]}! 👋
            </span>
          </div>
        </nav>

        <main className="main-content">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Welcome back!</h1>
            <p className="dashboard-subtitle">
              Here's your financial summary for this month
            </p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <StatsCard
              label="Total Expenses"
              value={`$${total.toFixed(2)}`}
              icon="💰"
              change={`${expenseCount} transactions`}
            />
            <StatsCard
              label="This Month"
              value={monthExpenses}
              icon="📅"
              change={`${(monthExpenses / (expenseCount || 1) * 100).toFixed(0)}% of total`}
            />
            <StatsCard
              label="Average Expense"
              value={`$${avgExpense}`}
              icon="📊"
              change="Per transaction"
            />
            <StatsCard
              label="Transactions"
              value={expenseCount}
              icon="💳"
              trend={expenseCount > 0 ? 'neutral' : 'neutral'}
              change={recentExpense ? `Last: ${recentExpense.title}` : 'No expenses yet'}
            />
          </div>

          {/* Expense Management Section */}
          <div className="expense-section">
            <div className="expense-left-col">
              <div className="expense-form-card">
                <h3 className="section-title">
                  <span className="section-icon">➕</span>
                  Add Expense
                </h3>
                <ExpenseForm onSubmit={handleAdd} />
              </div>

              {/* Expense Breakdown Pie Chart */}
              <div
                className="expense-analytics-card"
                style={{
                  marginTop: '24px',
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)'
                }}
              >
                <h3 className="section-title">
                  <span className="section-icon">📊</span>
                  Expense Breakdown
                </h3>
                {dataByCategory.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
                    <span style={{ fontSize: '32px', display: 'block', marginBottom: '12px' }}>📈</span>
                    No expense data to analyze
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={dataByCategory}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {dataByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#6366f1'} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Total Spent']}
                        contentStyle={{
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-md)',
                          color: 'var(--text-primary)'
                        }}
                      />
                      <Legend
                        iconType="circle"
                        layout="horizontal"
                        verticalAlign="bottom"
                        align="center"
                        wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="expense-list-card">
              <h3 className="section-title">
                <span className="section-icon">📋</span>
                Recent Transactions
              </h3>
              <ExpenseList expenses={expenses} onDelete={handleDelete} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

