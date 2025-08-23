const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 5500;

app.use(cors({ origin: "http://127.0.0.1:5500" }));   ///  change korechi ami ;
app.use(express.json()); 

app.use(express.static(path.join(__dirname)));

mongoose.connect("mongodb://127.0.0.1:27017/BloggingWebsite")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

const userSchema = new mongoose.Schema({
    username: String,
    email: { type: String, unique: true }, 
    password: String,
    profession: String,
    birthdate: String,
    gender: String
});
const User = mongoose.model("User", userSchema);

app.post("/SignUp", async (req, res) => {
    try {
        const { username, email, password, profession, birthdate, gender } = req.body;

        console.log("Received data:", { username, email, profession, birthdate, gender }); 

        if (!username || !email || !password) {
            return res.status(400).json({ message: "Username, email, and password are required!" });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long!" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists!" });
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create a new user with hashed password
        const newUser = new User({ 
            username, 
            email, 
            password: hashedPassword, // Store the hashed password
            profession, 
            birthdate, 
            gender 
        });
        
        console.log("Attempting to save user:", { ...newUser.toObject(), password: '[HASHED]' });
        
        await newUser.save();

        console.log("User saved successfully:", { ...newUser.toObject(), password: '[HASHED]' }); 
        res.json({ message: "Signup successful!" });
    } catch (error) {
        console.error("Error saving user:", error); 
        if (error.code === 11000) { 
            res.status(400).json({ message: "Email already exists!" });
        } else {
            res.status(500).json({ message: error.message || "Internal Server Error" });
        }
    }
});


// app.use(cors({ origin: "http://127.0.0.1:5500" }));

app.post("/login", async (req, res) => {
    try {
        console.log("login cholche akhon try hocche.")
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required!" });
        }

        // Find the user by email
        const user = await User.findOne({ email });
        
        // If user doesn't exist
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password!" });
        }

        // Compare the provided password with the hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password!" });
        }

        // User authenticated successfully
        res.json({ 
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profession: user.profession
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: error.message || "Internal Server Error" });
    }
});

app.use((req, res) => {
    res.status(404).send("Page not found!");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});