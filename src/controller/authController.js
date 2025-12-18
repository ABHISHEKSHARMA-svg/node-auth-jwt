const User = require("../model/user.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register a new user
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
         const hashedPassword = await bcrypt.hash(password, 10);
         await User.create({  name , email, password: hashedPassword });
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// this code for login user for understranding

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid email or password" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ error: "Invalid email or password" });
        }


        // json web token 

        const accessToken = jwt.sign(
            { userId: user._id },
            process.env.SECRET_KEY,{expiresIn:"1m"}
        );

        const refreshToken = jwt.sign(
            { userId: user._id },
            process.env.SECRET_KEY,{expiresIn:"7d"}
        );

        user.refrershedToken = refreshToken;
        await user.save();

        res.status(200).json({ accessToken, refreshToken });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// for refreshtoken code 

exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        const decoded = jwt.verify(refreshToken, process.env.SECRET_KEY);
         const newAccessToken = jwt.sign(
            { userId: decoded.userId },
            process.env.SECRET_KEY,
            { expiresIn: "1m" }
        );
        res.status(200).json({ accessToken: newAccessToken });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

