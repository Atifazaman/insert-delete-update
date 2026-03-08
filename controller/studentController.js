const db=require('../utils/Database')

const addEntries=(req,res)=>{
const {name,email}=req.body
const insertQuery=`INSERT INTO Students(name,email)VALUES(?,?)`
db.execute(insertQuery,[name,email],(err)=>{
    if(err){
        console.log(err.message)
        res.status(500).send(err.message)
        db.end()
        return
    }
    console.log("Values has been added to the database")
    res.status(200).send(`Student with name: ${name} added successfully`)
})
}
const updateEntry=(req,res)=>{
    const {id}=req.params
    const {name,email}=req.body

    const updateQuery=`UPDATE students set name=?,email=? where id=?`
    db.execute(updateQuery,[name,email,id],(err,result)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return
        }
        if(result.affectedRows===0){
            res.send("User Not Found")
            return 
        }
        res.status(200).send("User has been updated")
    })
}
const deleteEntry=(req,res)=>{
const {id}= req.params
const deleteQuery=`DELETE FROM students where id=?`
db.execute(deleteQuery,[id],(err,result)=>{
    if(err){
        console.log(err.message)
        res.status(500).send(err.message)
        db.end()
        return
    }
if(result.affectedRows===0){
    res.status(404).send("User not found")
    return
}
res.status(200).send(`User with id:${id} deleted`)
})
}
module.exports={
    addEntries,
    updateEntry,
    deleteEntry
}