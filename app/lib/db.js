import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI) {
  throw new Error('MONGODB_URI is not Connected .env.local')
}

let isConnected = false;
export const connectDB = async () => {
    if(isConnected) return;
    try {
      await mongoose.connect(MONGODB_URI,{
        dbName:"Auth",
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      isConnected = true;
      console.log('MongoDB connected')
    } catch(error){
      console.log(error)
    }
} 