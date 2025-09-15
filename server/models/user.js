const mongoose = require('mongoose')
const UserSchema = new mongoose.Schema({
    userName: {
        type: String,
        require: true,
        unique: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true,

    },
    role: {
        type: String,
        default: 'User'
    }
})


const User = mongoose.model('User', UserSchema);
module.exports = User;
