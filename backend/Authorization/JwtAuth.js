const jwt= require('jsonwebtoken')

const jwtAuthmiddleware= (req,res,next)=>{
    // first check req header has authorization or not
    const authorization = req.headers.authorization
    if(!authorization){
        return res.status(401).json({error:'token not found'})
    }
    // extract the jwt token from the req headers

    const token= req.headers.authorization.split(' ')[1]
    if(!token){
        return res.status(401).json({error:'unauthriation'})
        
    }  




    // verify the jwt token 

    try{
        const decoded = jwt.verify(token,process.env.SCECRET_CODE)
        // attach the user information to the req.object
        req.user= decoded
        next()
    }
    catch(err){
        console.log(err)
        res.status(401).json({error:'invalid token'})
    }

}


//      fucntion to generate token

const generateToken = (userdata)=>{
    return jwt.sign(userdata,process.env.SCECRET_CODE,{
        expiresIn: "1d"
    })
}

module.exports= {jwtAuthmiddleware,generateToken}
