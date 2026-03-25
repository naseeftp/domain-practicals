import express from 'express'

const app=express()

app.get('/',(req,res)=>{
    res.send('server is running sucess')
})
app.get('/div/path/:a/:b',(req,res)=>{
    const num1=req.params.a
    const num2=req.params.b
    if(isNaN(num1)||isNaN(num2))
    {
        return res.send('enter valid numbers')
    }
    const result=num1/num2
    res.send(`the result of division is ${result}`)

})

app.get('/div/query',(req,res)=>{
    const num1=req.query.a
    const num2=req.query.b
    if(isNaN(num1)||isNaN(num2))
    {
        return res.send('invalid numbers')
    }
    const result=num1/num2
    return res.send(`the result of calculation ${result}`)

})

app.listen(3000,()=>{
   console.log('server is running') 
})



