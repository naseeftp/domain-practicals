let requests={}

function ratelimiting(req,res,next){
const ip=req.ip;
if(!requests[ip])
{
     requests[ip]=1
     setTimeout(()=>{
       delete(requests[ip])
     },60*1000)
} 
else{
    if(requests[ip]>=6)
    {
        return res.status(429).send({message:'too many request only 6 request are allowed'})
    }
    requests[ip]++
} 


next()

}