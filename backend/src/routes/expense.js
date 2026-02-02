// create  expense ==> post at /expense
// update expense  ==> put at /expense/id
// delete expense  ==> delete at /expense/id
// list   expense  ==> get /expense


import express from 'express';

import { createExpense, updateExpense, deleteExpense, listExpenses } from '../controllers/Expense';


// this creates the mini app
const router = express.Router();

router.post('/', createExpense);

// update expense

router.put('/:id', updateExpense);

// delete expense

router.delete('/:id', deleteExpense);

// list expenses

router.get('/', listExpenses);


export default router;