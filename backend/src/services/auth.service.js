const bcrypt = require('bcrypt');
const User = require('../models/User');

const createError = (message, status) => {
    const error = new Error(message);
    error.status = status; 
    return error; 
}

const signup = async ({email, password}) => {
    if(typeof email !== 'string' || typeof password !== 'string' || !email || !password){
        throw createError("Email and password are required", 400);
    }

    // trims whitespace and converts email to lowercase
    email = email.trim().toLowerCase();
    
    if(!/^[^\s@]+@ucsd\.edu$/.test(email)){
        throw createError("Please enter your @ucsd.edu email address", 400);
    }

    if(password.length < 8){
        throw createError("Password must be at least 8 characters long", 400);
    }

    const existingUser = await User.findOne({email});
    if(existingUser){
        throw createError("Email is already taken", 409);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    //saving to database 
    const user = await User.create({email, passwordHash});
    
    return {id: user._id, email: user.email};
};

module.exports = {signup};