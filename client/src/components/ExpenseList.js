import React from 'react';

const ExpenseList = ({ expenses = [], onDelete }) => {
  const getCategoryEmoji = (category) => {
    const emojis = {
      Food: '🍔',
      Transport: '🚗',
      Entertainment: '🎬',
      Utilities: '💡',
      Health: '💊',
      Shopping: '🛍️',
      Other: '📌',
    };
    return emojis[category] || '📌';
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: '#FF6B6B',
      Transport: '#4ECDC4',
      Entertainment: '#FFE66D',
      Utilities: '#95E1D3',
      Health: '#F38181',
      Shopping: '#AA96DA',
      Other: '#FCBAD3',
    };
    return colors[category] || '#6366f1';
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <p className="empty-text">No expenses yet</p>
        <p className="empty-subtext">Start by adding your first expense above</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div
          key={expense._id}
          className="expense-item"
          style={{
            borderLeftColor: getCategoryColor(expense.category),
          }}
        >
          <div className="expense-details">
            <div className="expense-title">
              <span style={{ marginRight: '8px' }}>
                {getCategoryEmoji(expense.category)}
              </span>
              {expense.title}
            </div>
            <div className="expense-meta">
              <span className="expense-category">{expense.category}</span>
              <span>{new Date(expense.date).toLocaleDateString()}</span>
              {expense.notes && <span>• {expense.notes}</span>}
            </div>
          </div>
          <div className="expense-amount">${Number(expense.amount).toFixed(2)}</div>
          <button
            className="btn-delete"
            onClick={() => onDelete(expense._id)}
          >
            🗑️ Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;

