require('dotenv').config();
const express=require('express');const cookieParser=require('cookie-parser');const connectDB=require('./config/db');const errorMiddleware=require('./middleware/errorMiddleware');
const app=express();app.use(express.json());app.use(cookieParser());
app.get('/health',(req,res)=>res.json({success:true,message:'Loan Request Workflow API is healthy'}));
app.use('/api/auth',require('./routes/authRoute'));app.use('/api/requests',require('./routes/requestRoute'));
app.use((req,res)=>res.status(404).json({success:false,message:'Route not found'}));app.use(errorMiddleware);
const PORT=process.env.PORT||5000;
connectDB().then(()=>app.listen(PORT,()=>console.log(`Server running on ${PORT}`))).catch(e=>{console.error('Failed to start server:',e.message);process.exit(1);});
