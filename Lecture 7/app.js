//run & observe blocking and async
const http= require('http');
const fs= require('fs');
const server= http.createServer((req,res)=>{

console.log('1. Start of script');

//Syncronos (blocking) opration
console.log('2. reading file syncronously');
const dataSync = fs.readFileSync('user-details.txt','utf8');
console.log('3. Syncronous read complete');

//Asyncronous (non-blocking) opration
console.log('4. Reading file asynchronously');
fs.readFile('user-details.txt', 'utf8', (err, dataSync)=>{
    if(err) throw err;
    console.log('6. Asyncronous read complete');
})

console.log('5. End of script');
})

const PORT=3001
server.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
})