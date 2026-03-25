import {exec} from 'child_process'
import { stderr, stdout } from 'process'



exec('git --version',(error,stdout,stderr)=>{
    if(error){
        console.log( `error while getting git version ${error.message}`)
        return
    }
    else{
        console.log(`your current git version ${stdout}`)
    }
})