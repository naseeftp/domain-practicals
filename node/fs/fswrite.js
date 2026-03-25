import fs from 'fs'

fs.writeFile('input.txt','iam the content of the input file',(error)=>{
if(error)
{
    console.log('error while creating fs file',error)
}

console.log('file created')

})