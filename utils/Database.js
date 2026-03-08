const mysql=require('mysql2')
const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"aaaa",
    database:"students"
})
const tableQuery=`CREATE TABLE IF NOT EXISTS students(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(25),email VARCHAR(30))`

connection.execute(tableQuery,(err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log("Table has been created")
})

module.exports=connection