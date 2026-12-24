const authService = require('../services/auth.service');

const signup = async (req, res) => {
    try{
        const user = await authService.signup(req.body);
        res.status(201).json(user);
    } catch(error){
        if(error.status){
            return res.status(error.status).json({message: error.message});
        }
        else{
            console.error("Signup failed: ", error);
            return res.status(500).json({message: "Failed to create user"});
        }
    }
}

module.exports = {
    signup,
}