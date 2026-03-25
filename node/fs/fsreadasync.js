import fs from 'fs/promises'


async function readfile(){
try {
  const data=await fs.readFile('input.txt','utf-8')   
   console.log('this is the content of the file-------->',data)

} catch (error) {
    console.log('error while reading the file',error)
}

}

readfile()
