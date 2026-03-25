import fs from 'fs'
const readStream=fs.createReadStream('input.txt')

readStream.on('data',(chuck)=>{
    console.log('data recieving  :',chuck.toString())
})
readStream.on('end',()=>{
    console.log('data reading finished')
})
