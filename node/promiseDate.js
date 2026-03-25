const array = [2, 4, 6, 8,3]
import fs from 'fs'
function chekarrayandstore(array) {
    return new Promise((resolve, reject) => {
        const some=array.some((value)=>value%2!==0)
        if (some) {
            const date=new Date().toLocaleString()
            resolve(`resolve of  ${date}`);
        }
        else {
           
           reject('array doesnt contain odd numbers')
        }

    })

}

chekarrayandstore(array)
.then((result)=>{
   fs.writeFile('date.txt',result,(error)=>{
     if(error)
     {
        console.log('error while creating file')
     }
     else{
        console.log('file creating successfully')
     }

   })
})
.catch((error)=>{
    console.error(error)
})

