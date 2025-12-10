import mongoose from "mongoose"


export const dbconnect = ()=>{
    try {
        mongoose.connect(process.env.MONGODB_URL)

    } catch (error) {
        console.log(`error in connecting database ${error}`)
    }
}