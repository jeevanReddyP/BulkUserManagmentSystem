const mongoose=require("mongoose")

const financialSchema={
walletBalance:{
    type:Number,
    default:0,
    min:0
}
}

const accountSchema={
    isBlocked:{
        type:Boolean,
        default:false
    },
    kycStatus:{
     enum:["Pending","Approved","Rejected"],
     default:"Pending"
    }
}

const deviceSchema={
deviceInfoipAddress:{
    type:String
},
deviceInfodeviceType:{
type:String
},
deviceInfoos:{
    type:String
}
}

const SystemManaged={
createdAt:{
    type:Date
},
updatedAt:{
    type:Date
}
}

const userSchema={
    name:{
        type:String,
        required:true,
        min:3
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    phone:{
        type:Number,
        required:true,
        unique:true
    },
    financial:financialSchema,
    account:accountSchema,
    Device:deviceSchema,
    SystemManaged
}

module.exports=new mongoose.Schema("User",userSchema)