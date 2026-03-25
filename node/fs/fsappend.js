import { error } from 'console'
import fs from 'fs'

fs.appendFile('input.txt','       ------this is the appended content ',(error)=>{
  if(error)
  {
    console.log('error while appending file',error)
  }
   console.log('file appended successfully')

})