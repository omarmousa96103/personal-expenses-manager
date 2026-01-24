import Expense from '../models/Expense.js';
import mongoose from 'mongoose';

export const createExpense = async (req, res) => {
  try {
    const { userId, amount, category, date, description } = req.body;

    if (!userId || !amount || !category || !date) {
      return res.status(400).json({
        message: 'userId, amount, category and date are required'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid userId' });
    }

    const expense = await Expense.create({
      userId,
      amount,
      category,
      date,
      description
    });

    res.status(201).json({
      message: 'Expense created successfully',
      expense
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};


export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid expense id' });
    }

    const expense = await Expense.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.status(200).json({
      message: 'Expense updated successfully',
      expense
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid expense id' });
    }

    const expense = await Expense.findByIdAndDelete(id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.status(200).json({
      message: 'Expense deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};
 

// listing expenses with pagination and filtering by date and category

export const listExpenses = async (req, res) => {

    try{
        const {userId, page, limit, startDate, endDate, category} = req.query;
        if(!userId){
            return res.status(400).json({message: 'userId is required'});
        }
        const query = { userId };
        if(startDate && endDate){
            query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
        }
        const expenses = await Expense.find(query)
            .limit(limit)
            .skip((page - 1) * limit);

        res.status(200).json({
            message: 'Expenses listed successfully',
            expenses
        });
    }
    catch(error){
        res.status(500).json({
            message: 'Server error',    
            error: error.message
        });
    }
};