import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // This connects to your local MongoDB and uses a database named 'studentDB'
        const conn = await mongoose.connect('mongodb://localhost:27017/studentDB');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Stop the server if connection fails
    }
};

export default connectDB;