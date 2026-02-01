const pool = require("../config/db");

const createStudent = async(name,email,age)=>{
    const [result]  = await pool.execute("INSERT INTO student (name,email,age) values (?,?,?)",[name,email,age]);
    return result;
};
const getStudent = async()=>{
    const [student] = await pool.query("select * from student ");
    return student;
};
const getStudentById = async(id)=>{
    const [row] = await pool.execute("select * from student where id =? ",[id]);
    if(row.length === 0 ){
        return null;
    }
    return row[0];
};

const updateStudent = async(id,name,email,age)=>{
    const [result] = await pool.execute("UPDATE student SET name =?,email=?,age=? WHERE id = ?",[name,email,age,id]);
    return result;
};

const deleteStudent =  async(id)=>{
    const [result] = await pool.execute("DELETE FROM student WHERE id =?",[id]);
    return result;
}

module.exports={
    createStudent,
    getStudent,
    getStudentById,
    updateStudent,
    deleteStudent,
};