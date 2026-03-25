import fs from 'fs/promises'

async function createFile(){
    try {
      await fs.writeFile('input.txt','this is the content of writing fs file asyn')        
      console.log('file created success full')

    } catch (error) {
        console.log('error while creating file',error)
    }
  }
  createFile()