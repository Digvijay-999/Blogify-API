const requestLogger = (res,req,next)=>{
    console.log(`Request Recieved : ${req.method} ${req.originalUrl}`);
    next();
}
module.exports = requestLogger;