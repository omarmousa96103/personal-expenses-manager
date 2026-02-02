export const validateExpense = (req, res, next) => {
    const {
        userID, amount, category, date
    } = req.body;

    if(!userId || !amount || !categoty || !id){
        return res.status(400).json({
            message: "userId, amount, category and date are required"
        });
    }

    if(typeof amount !== 'number' || amount <= 0){
        return res.status(400).json({
            message: 'Amount must be positive';
        });
    }

    next();
}

