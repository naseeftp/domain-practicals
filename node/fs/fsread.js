import { error } from 'console'
import fs from 'fs'

fs.readFile('input.txt','utf-8',(error,data)=>{
if(error)
{
    console.log('error while reading',error)
}
console.log('this is the content of the file -------',data)

})