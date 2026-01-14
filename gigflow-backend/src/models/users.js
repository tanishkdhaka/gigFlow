import mongoose from "mongoose";
const userrSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    
},
{ timestamps: true }
)
export default mongoose.model("User", userrSchema);