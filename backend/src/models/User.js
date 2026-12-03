const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

        username: {
            type: String, 
            required: [true, "Please enter a username"],
            unqiue: true,
            trim: true,
        },

        email: {
            type: String, 
            required: [true, "Please enter an email"],
            unique: true,
            lowercase: true, 
            trim: true,
            match:[/^[^\s@]+@ucsd\.edu$/, "Please enter your @ucsd.edu email address"],
        },

        passwordHash :{
            type: String,
            required: [true, "Please enter a password"],
            select: false,
        },

        googleId: {
            type: String, 
            required: false,
        }
    },
    {timestamps: true}
);

const User = mongoose.model('User', userSchema);
module.exports = User; 