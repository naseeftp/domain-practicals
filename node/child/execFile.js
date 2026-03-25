import {execFile} from 'child_process'
import { stderr, stdout } from 'process'



execFile('node',['add.js'],(error,stdout,stderr)=>{
if(error)
{
    console.log('error',error)
    return
}else{
    console.log('result',stdout)
}

})