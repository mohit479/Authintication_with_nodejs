const userModule = require("../models/user.module");
const jwt = require("jsonwebtoken");

async function registerUser(req,res){
        const {username, email, password} = req.body;

        const user= await userModule.create({
            username,email,password
        })

        const token = jwt.sign({
            id:user._id
        },process.env.JWT_SECRET);


        res.status(201).json({
            message:"user created",
            user,
            token
        })
}


module.exports = {registerUser}


// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5OGMyZWVmZThiNWIzNTYxZGY0NjJkNyIsImlhdCI6MTc3MDc5NDczNX0.5vZ1dmrjIpIb0LcL_yIcs1Q6I3retDB43FZje20iq0o"