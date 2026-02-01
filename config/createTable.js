const pool = require("../config/db");

const createTable = async()=>{
    try{
   await pool.query(`CREATE TABLE IF NOT EXISTS student (id INT AUTO_INCREMENT PRIMARY KEY,
                     name VARCHAR(255),
                     email VARCHAR(255) UNIQUE,
                     age INT)`);
            console.log("DATABASE CREATED TABLE SUCCESSFUL");
    }catch(error){
        console.error(" Error creating tables:", error.message);
    }
};

module.exports=createTable;