import express from "express"

const app = express()

const port = process.env.PORT || 8080

app.get("/", (req,res)=>{
    return res.json({msg : "hello "})
})

app.listen(port , ()=>{
    console.log("server started at port 8080");
    
})