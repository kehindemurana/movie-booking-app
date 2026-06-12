const express = require('express');
const app = express();
const env = require('dotenv');
const mongoose = require('mongoose');
env.config();
const PORT = process.env.PORT || 3000;


app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.get('/product', (req, res)=>{
  console.log('hitting /');
  
  return  res.json({
    sucess: 'true'
  })
});

app.listen(process.env.PORT, async()=>{
    console.log(`app listening on port ${PORT}`);
    try{
   await mongoose.connect(process.env.DB_URL );
   console.log('successfully connected to mongoDB');
    } catch (error){
      console.error('MongoDB connection error:', error);
      
    }
})