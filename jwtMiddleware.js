const jwt = require('jsonwebtoken')
const jwtMiddleware=(req,res,next)=>{
console.log("inside jwt middleware");
const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json("Authorization failed..token is missing");
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json("Authorization failed..token is missing");
    }if(token){
    try{
 const jwtResponse = jwt.verify(token,process.env.JWT_PASSWORD)
 console.log(jwtResponse);
 req.userId=jwtResponse.userId
 next()
 
    }
    catch(err){
    res.status(401).json("Authorization failed..Please login")
    }
} 
else{
    
    res.status(404).json("Authorization failed..token is missing")
}

}
module.exports=jwtMiddleware