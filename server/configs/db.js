import mongoose  from "mongoose";

const connectDB = async () => {
    try {
        const mongoUri = `${process.env.MONGODB_URI.replace(/\/$/, '')}/quickshow`;
        mongoose.connection.on('connected', ()=> console.log('Database Connected'));
        await mongoose.connect(mongoUri)
    }catch (error) {
        console.log(error.message);
        
    }
}

export default connectDB;
