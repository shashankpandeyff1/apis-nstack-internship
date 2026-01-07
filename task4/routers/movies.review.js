import express from "express"
let router=express.Router();
import {addReview,updateReview} from "../controllers/movies.controller.js"
router.use(express.json())
router.use(express.urlencoded({extended:true}))
router.put("/:id",updateReview)


export default router;