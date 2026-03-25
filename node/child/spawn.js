import {spawn} from 'child_process'


const child=new spawn('node',['-e',
    `for(i=1;i<=5;i++){
      console.log(i)
    }`
])


child.stdout.on('data',(data)=>{
    console.log('output data',data.toString())
})
child.stderr.on('data',(data)=>{
    console.log('Error',data.toString())
})

child.on('close',(code)=>{
    console.log('child process finies',code)
})


// When you run Node.js from your terminal, you usually do node app.js. However,
//  Node.js has a "short-cut" mode called Eval mode (using the -e flag).
//  This allows you to pass a string of JavaScript code directly to the engine without creating a file

// 1. Why did 2, 3, 4, and 5 appear together?
// Notice how 1 appeared by itself, but 2, 3, 4, 5 appeared in a single block. 
// When using spawn, data is sent in chunks.
//  Because a computer processes a simple for loop much faster than the stream can "pipe" the data,
//  the Operating System often groups several console.log statements into one single chunk to save resources.