const middle = (req,res,next)=>{
    try{
        console.log(a);
    }
    catch (error){
        console.log(error);
        next(error);
    }
}

const errMiddle = (err,req,res,next) =>{
    console.log(err);
    res.status(500).json({message : err.message});
}
module.exports = {middle , errMiddle};