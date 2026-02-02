// create  expense ==> post at /expense
// update expense  ==> put at /expense/id
// delete expense  ==> delete at /expense/id
// list   expense  ==> get /expense


import express from 'express';

import { createExpense, updateExpense, deleteExpense, listExpenses } from '../controllers/Expense';
import { validateObjectId } from '../middleware/validateObjectId';
import { validateObjectId } from '../middleware/validateObjectId';


// this creates the mini app
const router = express.Router();

router.post('/', validateExpense, createExpense);

// update expense

router.put('/:id', validateObjectId('id'), updateExpense);

// delete expense

router.delete('/:id', validateObjectId('id'),deleteExpense);

// list expenses

router.get('/', listExpenses);

// always have the order of router.action('/id', middleware, controller)
export default router;