import mongoose from "mongoose";

export const validateObjectId = (paramName = 'id') =>{
    return (req, res, next) =>
    {
        const value = req.params[paramName];
        if(!mongoose.Types.ObjectId.isValid(value)){
            return res.satus(400).json({
                message: 'INVALID ${paramName}'
            });
        }

        next();
    }
}

// validates of id exists

