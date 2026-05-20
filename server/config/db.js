import mongoose from "mongoose";

const connectDB = async(req,res) => {
    try {
       await mongoose.connect(process.env.MONGODB_URL)
       console.log("db connected")
    } catch (error) {
        console.log(`DB Error ${error}`)
    }
}
export default connectDB;