const express= require('express')
const app=express()
const db=require("./utils/Database")
const studentRoute=require("./routes/studentsRoutes")

app.use(express.json())
app.use("/students",studentRoute)

app.listen(3000,()=>{
    console.log("Server is running")
})