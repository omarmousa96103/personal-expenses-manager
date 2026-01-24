import Expense from '../models/Expense.js';
import mongoose from 'mongoose';

export const createExpense = async (req, res) => {

    try{
        const {
            userId, amount, description, category, date
        } = req.body;
        const expense = new Expense({
            userId: mongoose.Types.ObjectId(userId),
            amount,
            description,
            category,
            date
        });
        await expense.save();
        res.status(201).json({ message: 'Expense created successfully', expense });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });   
        }
    }

export const updateExpense = async (req, res) => {

    try{
        const {id} = req.params;
        const updates = req.body;
        const expense = await Expense.findByIdAndUpdate(id, updates, { new: true });
        if(!expense){
            return res.status(404).json({ message: 'Expense not found' });
        }   
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });   
    }   
};
export const deleteExpense = async (req, res) => {
    try{
        const {id} = req.params;
        const expense = await Expense.findByIdAndDelete(id);
        if(!expense){
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });   
    }
}