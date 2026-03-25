import fs, { createReadStream, createWriteStream } from 'fs'
import { Transform } from 'stream'


const readStream=createReadStream('input.txt')
const writeStream=createWriteStream('transformed.txt')

const capitalize=new Transform({
    transform(chunk,encoding,callback)
    {
        const upperdata=chunk.toString().toUpperCase()
        callback(null,upperdata)
    }
})

readStream.pipe(capitalize).pipe(writeStream)