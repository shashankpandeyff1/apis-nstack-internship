import mysql from "mysql2/promise"
import dotenv from "dotenv"
dotenv.config()
let db;
export const dbCon=async()=>{
    try{
     if(db) return db;
     db=await mysql.createConnection({
        host:process.env.host,
        user:process.env.user,
        password:process.env.password,
        database:process.env.database
     })
     console.log(`db connected!!!`, db)
     return db;
    }catch(e){
        console.log(`db con error:${e}`)
        //res.status(500).json({server_response:"db con error"})
    }
}