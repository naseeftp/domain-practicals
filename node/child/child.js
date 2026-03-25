let count=0,interval;
interval=setInterval(()=>{
console.log(count)
count++
if(count>10)
{
    clearInterval(interval)
    process.exit(0)
}
},1000)