const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns")
dns.setServers(["8.8.8.8", "8.8.4.4"]) 

const app = express();

app.use(cors({
    origin: ["*"],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));
app.use(express.json());

mongoose.connect("mongodb+srv://deviprasannalanka_db_user:45aL8xw2854H4s86@cluster0.prvtjp8.mongodb.net/Employee?appName=Cluster0")
.then(()=>console.log("Database Connected"))
.catch((err)=>console.log("Connection Failed", err));

const employeeSchema = new mongoose.Schema({
    name: String,
    department: String,
    isOnLeave:{
        type:Boolean,
        default:false
    }
});

const EmployeesModel = mongoose.model("Employees", employeeSchema);

app.get("/", (req,res)=>{
    res.send("My First Project Is Working.......");
});

app.post("/create/employee", async(req,res)=>{

    const employee = new EmployeesModel({
        name:req.body.name,
        department:req.body.department,
        isOnLeave:false
    });

    await employee.save();

    res.json(employee);
});

app.get("/all/employee", async(req,res)=>{

    const employees = await EmployeesModel.find();

    res.json(employees);

});

app.put("/update/employee", async(req,res)=>{

    await EmployeesModel.updateOne(
        {department:req.body.department},
        {$set:{name:req.body.name}}
    );

    res.send("Updated");

});

app.patch("/update/isOnLeave", async(req,res)=>{

    await EmployeesModel.updateOne(
        {department:req.body.department},
        {$set:{isOnLeave:req.body.isOnLeave}}
    );

    res.send("Updated");

});

app.delete("/delete/employee", async(req,res)=>{

    await EmployeesModel.deleteOne({
        department:req.body.department
    });

    res.send("Deleted");

});
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});