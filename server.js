const express=require("express")
const mongoose=require("mongoose")
const connectedtoDB = require("./database/db")
const userRoutes=require("../BulkUserManagmentSystem/routes/user.routers")
const app=express()
app.use(express.json())
connectedtoDB()
app.use("/",(req,res)=>res.json({ok:true}))
app.use("/api",userRoutes)
const PORT=process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server Started at PORT ${PORT}`)
})