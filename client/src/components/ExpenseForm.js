import React, { useState } from 'react';

const ExpenseForm = ({ onSubmit, initial = {} }) => {
  const [title, setTitle] = useState(initial.title || '');
  const [amount, setAmount] = useState(initial.amount || '');
  const [category, setCategory] = useState(initial.category || 'Food');
  const [date, setDate] = useState(initial.date ? initial.date.slice(0, 10) : '');
  const [notes, setNotes] = useState(initial.notes || '');

  const categories = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Health', 'Shopping', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || amount === '') {
      alert('Please provide title and amount');
      return;
    }
    onSubmit({ title, amount: Number(amount), category, date: date || new Date(), notes });
    setTitle('');
    setAmount('');
    setCategory('Food');
    setDate('');
    setNotes('');
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">What did you spend on?</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Coffee, Dinner, Gas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Amount ($)</label>
        <input
          type="number"
          step="0.01"
          className="form-input"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Date</label>
        <input
          type="date"
          className="form-input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Notes (Optional)</label>
        <input
          type="text"
          className="form-input"
          placeholder="Add a note..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button className="btn-primary" type="submit">
        ✓ Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;

