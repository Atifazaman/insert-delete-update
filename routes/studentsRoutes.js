const express=require("express")
const studentRoute=express.Router()
const studentController=require("../controller/studentController")

studentRoute.post("/add",studentController.addEntries)
studentRoute.put("/:id",studentController.updateEntry)
studentRoute.delete("/:id",studentController.deleteEntry)

module.exports=studentRoute