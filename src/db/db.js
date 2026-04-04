const mongoose=require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('connected db')
    }
    catch(err){
        console.error('error connecting with db',err)
    }
}


module.exports=connectDB