const studentModel = require("../model/studentModel");
const AppError = require("../utils/appError");

//get
const getstudent = async(req,res,next)=>{
    try{
        const rows = await studentModel.getStudent();
        res.json(rows);
    }catch(error){
        next(error);
    }
};

//getbyid

const getStudentById = async(req,res,next)=>{
    try{
       const {id} = req.params;
       const row = await studentModel.getStudentById(id);
       if(!row){
        return next(new AppError("User not found",404));
       }
       res.status(200).json({
          status : "success",
          data : row
       });
    }catch(error){
        next(error);
    }
} ;

//create
const createStudent = async(req,res,next)=>{
    try {
        const {name,email,age}=req.body;
        if(!name ||!email ||!age ){
            return next(new AppError("name,email and age required",400));
        }
        const result = await studentModel.createStudent(name,email,age);
        res.status(201).json({
            message:"Student created successfully",
            status:"success",
            userId : result.inserId,
        });
    }catch(error){
        next(error);
    }
};

const updateStudent = async(req,res,next)=>{
    try{
        const {id} = req.params;
        const {name,email,age}=req.body;
        const result = await studentModel.updateStudent(id,name,email,age);
        if(result.affectedRows === 0){
            return next(new AppError("user not found ",404));
        } 
        res.status(200).json({
            message:"user update successfully",
            affectedRows:result.affectedRows,
            status:"success"
        });
    }catch(error){
        next(error);
    }
};

const deleteStudent = async(req,res,next)=>{
    try{
        const {id}=req.params;
        const result = await studentModel.deleteStudent(id);
        if(result.affectedRows===0){
            return next(new AppError("student not found",404));
        }
        res.status(200).json({
         message:"student deleted successfully",
         status:"success",
         affectedRows:result.affectedRows,
        });
    }catch(error){
        next(error);
    }
}

module.exports={
    createStudent,
    getstudent,
    getStudentById,
    updateStudent,
    deleteStudent,
};