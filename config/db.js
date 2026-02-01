const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    user:process.env.DB_USER,
    database:process.env.DB_NAME,
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0
});

(async ()=>{
    try{
    const connection = await pool.getConnection();
    console.log("database connected successfully");
    connection.release();
}catch(error){
    console.error("database fail:",error.message);
}

})();

module.exports=pool;