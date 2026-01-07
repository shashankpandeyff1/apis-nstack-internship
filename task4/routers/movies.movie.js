import express from "express"
let router=express.Router();
import {addMovie,displayMovies,displayMovie,addReview,updateReview} from "../controllers/movies.controller.js"
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.post("/movie",addMovie);
router.get("/",displayMovies);
router.post("/review/:id",addReview)
//router.put("/updatereview/:id",updateReview)
//router.get("/",displayMovie);

export default router;