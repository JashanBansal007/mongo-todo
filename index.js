const express = require('express');
const {authmiddleware} = require('./middleware');
const jwt = require('jsonwebtoken');        
const app = express();      
app.use(express.json());

const {userModel, todoModel} = require('./models');

mongoose.connect("mongodb+srv://jashanbansal1010_db_user:A7JV0hNPqhMos1ub@todo-mongo.eyjsbis.mongodb.net/todo-mongo");


app.post("/signup", async(req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await userModel.findOne({
        username : username,
        password: password
    });

    if(existingUser){
        res.json({
            message: "User already exists"
        })
        return;
    }

    const newUser = await userModel.create({
        username: username,
        password:password
    })
    res.json({
        id :newUser._id
    })

})

app.post("/signin", async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username: username,
        password: password
    });

    if(!userExists){
        res.json({
            message: "Invalid credentials"
        })
        return;
    }

    const token = jwt.sign({
        userId :userExists._id
    },"secretkey")


    res.json({
        token : token
    });


})

app.post("/todo",authmiddleware, (req,res) =>{
    const UserId = req.userId;
    const title = req.body.title;
    const description = req.body.description;

    const TODO = todoModel.create({
        userId : UserId,
        title : title,
        description : description
    })
})

app.get("/todos" ,authmiddleware, (Req,res)  => {
    const userId = req.userId;
    
    const userTodo = todoModel.findMany({
        userId : userId
    })
})

app.delete("/todo/:todoId", authmiddleware,(req,res) =>{
    const userId = req.userId;
    const todoId = parseInt(req.params.todoId);

    const todo = todoModel.deleteOne({
        id : todoId,
        userId : userId
    })
})







app.listen(3000);
