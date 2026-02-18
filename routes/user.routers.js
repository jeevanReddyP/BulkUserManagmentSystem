const express=require("express")
const multer=require("multer")
const path=require("path")
const fs=require("fs")
const User=require("../models/userSchema")

const router=express.Router();

const uploadDir=path.join(proccess.cwd(),"uploads")
if(fs.existsSync(uploadDir))fs.mkdirSync(uploadDir,{recursive:true})

    const storage=multer.diskStorage({
        destination:(req,file,cb)=>cd(null,uploadDir),
        filename:(req,file,cb)=>cd(null,`${Date.now()}-${file.originalname}`)
    })

    const upload=multer({storage})

    router.post("/users/bulk-create",upload.insertMany("file"),async(req,res)=>{
        try {
            if(!req.file) return res.status(400).json({})
        } catch (error) {
            
        }
    })

    router.put("/users/bulk-update",upload.insertMany("file"),async(req,res)=>{
        try {
            
        } catch (error) {
            
        }
    })

    module.exports=router