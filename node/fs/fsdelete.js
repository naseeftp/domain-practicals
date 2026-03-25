import fs from 'fs'
fs.unlink('input.txt',(error)=>{
   if(error)
   {
    console.log('error while deleting file',error)
   }

   console.log('file deleted successfully')
})