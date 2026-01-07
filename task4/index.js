import express from "express"
let app=express();
import movieRoutes from "./routers/movies.movie.js";
import movieReview from "./routers/movies.review.js"
let port=process.env.PORT || 8000;
app.use("/movies",movieRoutes);
app.use("/reviews",movieReview)
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.get("/",async(req,res)=>{
    res.status(200).json({server_response:"home route working"})
})


app.listen(port,()=>{
    console.log(`app listening on port:${port}`)
})