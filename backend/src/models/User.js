const mongooose = require('mongoose');

const userSchema = new  mongooose.SchemaTypeOptions({
    name: { type: String, required: true},
    email: {type: String, required:true, unique: true}
});

module.exports = mongooose.model('User', userSchema);
