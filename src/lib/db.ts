import mongoose from "mongoose";
const MONGODB_URI=process.env.MONGODB_URI!;

if(!MONGODB_URI){
    throw new Error("Please define mongodb uri in env file")
}
let cached=global.mongoose;
if(!cached){
    cached=global.mongoose={conn:null,promise:null};       // by default null
}

export async function connectToDatabase() {
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
       const opts={
        bufferCommands:true, //mongoose buffer commands when connection goes down until the driver manages to reconnect
        maxPoolSize:10                //maximum connection we can make
       } 
    cached.promise=mongoose.connect(MONGODB_URI,opts).then(()=> mongoose.connection)
    }

    try {
        cached.conn=await cached.promise
    } catch (error) {
        cached.promise=null
        throw error
    }
    return cached.conn;
   
}