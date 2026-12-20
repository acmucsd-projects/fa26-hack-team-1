const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

        // username: {
        //     type: String, 
        //     required: [true, "Please enter a username"],
        //     unique: true,
        //     trim: true,
        //     minlength: [3, "Username must be at least 3 characters long"],
        //     maxlength: [20, "Username cannot exceed 20 characters"],
        // },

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