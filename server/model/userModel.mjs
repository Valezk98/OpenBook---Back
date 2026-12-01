import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },
    
    password: { type: String, required: true },

    birthDate: { type: Date, required: true},

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})

const user = mongoose.model("User", userSchema, 'user');

export default user;