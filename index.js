const express = require('express');
const app = express();
const env = require('dotenv');
const mongoose = require('mongoose');
env.config();
const PORT = process.env.PORT || 3000;
const Movie = require('./models/movie.model')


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
   await Movie.create({
    name:"Bachan Pandey",
    description:"comedy series",
    casts:["Akshay Kumai", "ktiti Samon", "Jacklin Fernandez"],
    director: "Kehinde Murana",
    trailerUrl: "http://bacchanpandey/trailers/1",
    language: "Hindi",
    releaseDate: "18-03-2022",
    releaseStatus:"RELEASED"
   })
    } catch (error){
      console.error('MongoDB connection error:', error);
      
    }
})