import * as expenseService from '../services/expense.service.js';

export const createExpense = async (req, res) => {
  try {
    const expense = await expenseService.createExpense(req.body);

    res.status(201).json({
      message: 'Expense created successfully',
      expense
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const expense = await expenseService.updateExpense(
      req.params.id,
      req.body
    );

    res.status(200).json({
      message: 'Expense updated successfully',
      expense
    });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    await expenseService.deleteExpense(req.params.id);

    res.status(200).json({
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
};

export const listExpenses = async (req, res) => {
  try {
    const result = await expenseService.listExpenses(req.query);

    res.status(200).json({
      message: 'Expenses listed successfully',
      ...result
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
