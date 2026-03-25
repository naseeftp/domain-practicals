import fs from 'fs'

const writeStream=fs.createWriteStream('output.txt')

writeStream.write('hello ')
writeStream.write('world\n')
writeStream.end('stream finished')

