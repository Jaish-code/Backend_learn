//this is hoe we create server
//step 1 - use reqiere to create http module
const http= require('http');

// step 2 - create a function when client access the server we can see the "req" (request)
// function requestListener(req, res){
//     console.log(req);
// }

// step 3 - use ".createServer(callBackFunction)" method to start the server 
// http.createServer(requestListener); //server created but not listning

// step 4 - use ".listen(PORTno)" so we can listen(or acees info when client uses the server) and PORT no to give address to server  
// server.listen(3000); //3000 is called PORT genrally PORt no.s are low but for practicing we use bigger no.


// if we mix all together (chota krrke ek hi mai likhna)
const server= http.createServer((req, res)=>{
    console.log(req);
})
let PORT= 30001;
server.listen(PORT,()=>{
    console.log(`server is running at http:localhost: ${PORT}`);
})