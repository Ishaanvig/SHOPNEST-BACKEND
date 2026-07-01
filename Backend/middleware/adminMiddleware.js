const admin = (req , res , next)=>{
    if(req.user && req.user.role === 'admin'){
        next();
    }else{
        res.status(400).json({message :'Acess denied , admin only'})
    }
};
module.exports ={admin};