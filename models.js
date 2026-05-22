const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username : String,
    password : String

});

const TodoSchema = new mongoose.Schema({
    title : String,
    description : String,
    userId : mongoose.Types.ObjectId
})

const userModel = mongoose.model("users", UserSchema);
const todoModel = mongoose.model("todos", TodoSchema);


mongoose.model.exports = {
    userModel : userModel,
    todoModel : todoModel
}