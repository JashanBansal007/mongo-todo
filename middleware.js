const jwt = require('jsonwebtoken');


function authmiddleware(req,res,next){
    const token = req.headers.token;

    const decoded = jwt.verify(token, "secretkey");

    if(decoded.userId){
        req.userId = parseInt(decoded.userId);
        next();
    }else{
        res.json({message: "Unauthorized"});
    }
}

module.exports = {
    authmiddleware : authmiddleware
}