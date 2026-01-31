import express from "express";
const app=express();
app.use(express.json());
//============>Create simple application for Users
interface users{
    id:number,
    name:string,
    email:string
}
const Users: users[]=[];
//============>
app.get("/",(req,res)=>{
    res.json({message:"welcome in application"});
})
app.get("/api/users/",(req,res)=>{
    res.status(200).json(Users);
})
//============>Create User
app.post("/api/users/",(req,res)=>{
    const user=req.body;
    const User=Users.find((u)=>u.email===user.email);
    if(User){
        res.status(400).json({message:"User is already exists"});
        return
    }
    Users.push(req.body);
    res.status(201).send("create");
})
//============>Delete User
app.delete("/api/users/:userId",(req,res)=>{
   const Id=+req.params.userId;
   const userIndex=Users.findIndex((x)=>x.id===Id)
   if(userIndex===-1){
    res.status(404).json({ message: "User not found" });
    return
   }
   Users.splice(userIndex,1);
   res.status(200).json({message:"User deleted successfully"});
})
app.listen(4000,()=>{
    console.log("server is running on port 4000...");
    
})