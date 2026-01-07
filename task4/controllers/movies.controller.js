import { dbCon } from "../db/database.connection.js";
export const addMovie=async(req,res)=>{
    try{
     let db=await dbCon();
     let {name,rating}=req.body;
     let query=`insert into movie(name,rating) values(?,?)`;
     let [result]=await db.execute(query,[name,rating]);
     res.status(200).json({server_response:'movie data added successfully',data:req.body});
     console.log(req.body)
    }catch(e){
        console.log(`err:${e}`)
        res.status(500).json({server_response:'failed to add user data'})
    }
}
export const displayMovies=async(req,res)=>{
    try{
     let name=req.query.id;
     let db=await dbCon();
     if(name){
      let query1=`select review_msg from reviews where movie_id=?;`;
     let [result]=await db.execute(query1,[name]);
     let [result2]=await db.execute(`select name from movie where id=?`,[name]);
     res.status(200).json({server_response: `${result2[0].name} data fetched successfully`,data:result});
     }else{
     let query=`select * from movie;`;
     let [result]=await db.execute(query);
     res.status(200).json({server_response:'movies data fetched successfully',data:result});
     }
    }catch(e){
        console.log(`err:${e}`)
        res.status(500).json({server_response:'failed to add user data'})
    }
}
export const displayMovie=async(req,res)=>{
    try{
     let {id}=req.query;
     let db=await dbCon();
     let query=`select * from reviews where movie_id=?;`;
     let [result]=await db.execute(query,[id]);
     res.status(200).json({server_response: `${id} data fetched successfully`,data:result});
    }catch(e){
        console.log(`err:${e}`)
        res.status(500).json({server_response:'failed to add user data'})
    }
}
export const addReview=async(req,res)=>{
    try{
     let db=await dbCon();
     let movieID=req.params.id;
     let review=req.body.review;
     let query=`insert into reviews(review_msg ,movie_id) values(?,?)`;
     let [result]=await db.execute(query,[review,movieID]);
     let [fetchid]=await db.execute(`select id,name,rating from movie where id=?`,[movieID])
     let [fetchid2]=await db.execute(`select * from reviews where review_msg=?`,[review])
     let finalid=fetchid2[0].id;
     res.status(200).json({server_response:'new review added successfully',data:req.body,review_id:finalid,movie_info:fetchid});
     console.log(req.body)
     console.log(`fid:${fetchid2[0].id}`)
    }catch(e){
        console.log(`err:${e}`)
        res.status(500).json({server_response:'failed to add review data'})
    }
}
export const updateReview=async(req,res)=>{
    try{
     let db=await dbCon();
     let movieID=req.params.id;
     let review=req.body.review;
     let query=`update reviews set review_msg=? where id=?`;
     let [result]=await db.execute(query,[review,movieID]);
    // let [fetchid]=await db.execute(`select * from movie where id=?`,movieID)
     res.status(200).json({server_response:'new review added successfully',id:movieID});
     console.log(req.body)
    }catch(e){
        console.log(`err:${e}`)
        res.status(500).json({server_response:'failed to add review data',id:req.params.id,msg:req.body.review})
    }
}