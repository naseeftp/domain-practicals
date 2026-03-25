import { fork } from "child_process";
console.log('child process started')
const child=fork('./child.js')

child.on('exit',()=>{
  console.log('chld process finished')
})