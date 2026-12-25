const express=require('express')
const dotEnv=require('dotenv');
const mongoose=require('mongoose');
const cors = require('cors');
const mongoModule = require('./model/index')
dotEnv.config();
mongoose.connect(process.env.MONGO_PASSWORD)
.then(()=> {console.log("MongoDB connected successfully")})
.catch(error => {console.log(error)});



const app = express();
app.use(express.json());
app.listen(3000,() => {console.log('The server is running at 3000 port')})

app.use(cors(({origin:'http://localhost:5173',methods:['GET','POST','PUT','DELETE'],credentials:true}
)))
app.post('/upenpost',async(req,res)=>{
    try{
        const {empName,empModule}=req.body;
        const addEmp = new mongoModule({empName,empModule});
        await addEmp.save();
        res.status(200).json(addEmp);
    }
    catch(error){
        console.log(error);
    }
})

app.get('/upenget',async(req,res) => {
    try{
        const empRecords = await mongoModule.find();
        res.status(200).json(empRecords);

    }
    catch(error){
        console.log(error);
    }
})