const express = require('express');
const {authmiddleware} = require('./middleware');
const jwt = require('jsonwebtoken');        
const app = express();      
app.use(express.json());

const current_user_id = 1;
const current_todo_id = 1;

let USERS = [];
let TODOS = [];


app.post("/signup", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

})

app.post("/signin", (req,res) => {

})

app.post("/todo",authmiddleware, (req,res) =>{
    const UserId = req.userId;
    const title = req.body.title;
    const description = req.body.description;

    TODOS.push({
        id : current_todo_id++,
        title : title,
        description : description,
        userId : userId
    })
})

app.get("/todos" ,authmiddleware, (Req,res)  => {
    const userId = req.userId;
    const userTODOS = TODOS.filter(t => t.userId === userId);
    res.json(userTODOS);
})

app.delete("/todo/:todoId", authmiddleware,(req,res) =>{
    const userId = req.userId;
    const todoId = parseInt(req.params.todoId);

    TODOS = TODOS.filter(t => t.userId === userId && t.id === todoId);
})







app.listen(3000);
