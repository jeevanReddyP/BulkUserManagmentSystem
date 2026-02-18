const mongoose=require("mongoose")

const connectedtoDB=async () => {
    try {
        await mongoose.connect(process.env.MONGOURI)
        console.log("Connected to DB")
    } catch (error) {
        console.log(error.message)
    }
}
module.exports=connectedtoDB