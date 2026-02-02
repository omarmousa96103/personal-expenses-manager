import Expense from '../models/Expense.js';
import mongoose from 'mongoose';

/**
 * Create expense
 */
export const createExpense = async (data) => {
  const { userId, amount, category, date, description } = data;

  if (!userId || !amount || !category || !date) {
    throw new Error('userId, amount, category and date are required');
  }

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new Error('Invalid userId');
  }

  if (amount <= 0) {
    throw new Error('Amount must be greater than zero');
  }

  return await Expense.create({
    userId,
    amount,
    category,
    date,
    description
  });
};

/**
 * Update expense
 */
export const updateExpense = async (expenseId, updates) => {
  if (!mongoose.Types.ObjectId.isValid(expenseId)) {
    throw new Error('Invalid expense id');
  }

  const expense = await Expense.findByIdAndUpdate(
    expenseId,
    updates,
    { new: true }
  );

  if (!expense) {
    throw new Error('Expense not found');
  }

  return expense;
};

/**
 * Delete expense
 */
export const deleteExpense = async (expenseId) => {
  if (!mongoose.Types.ObjectId.isValid(expenseId)) {
    throw new Error('Invalid expense id');
  }

  const expense = await Expense.findByIdAndDelete(expenseId);

  if (!expense) {
    throw new Error('Expense not found');
  }
};

/**
 * List expenses with pagination & filtering
 */
export const listExpenses = async ({
  userId,
  page = 1,
  limit = 10,
  startDate,
  endDate,
  category
}) => {
  if (!userId) {
    throw new Error('userId is required');
  }

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new Error('Invalid userId');
  }

  const query = { userId };

  if (category) {
    query.category = category;
  }

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  return await Expense.find(query)
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));
};
