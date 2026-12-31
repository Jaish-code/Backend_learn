const http= require('http');
const fs= require('fs');

//buffering
const server= http.createServer((req,res)=>{
     console.log(req.url,req.method);
if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html');
    res.write(`<html>
        <head><title>Complete coding</title><head>
        <body>
        <form action="/submit-details" method="POST">
        <input type="text" name="username" placeholder="Enter your Name Here"><br>
        <label for="male">Male</label>
        <input type="radio" id="Male" name="gender" value="male"/><br>
        <label for="female">Female</label>
        <input type="radio" id="female" name="gender" value="female"/><br>
        <br><input type="submit" value="Submit"/>
        </form>
        </body>
        </html>
        `);
       return res.end();
}
const body=[];
req.on('data',(chunk)=>{
    console.log(chunk);
    body.push(chunk);
});
req.on('end',()=>{
    const parsedBody= Buffer.concat(body).toString();
    console.log(parsedBody);
    const param=new URLSearchParams(parsedBody);
    // const bodyObj= {};
    // for([key,val] of param.entries()){
    //     bodyObj[key]=val;
    // }
    // console.log(bodyObj);
    const bodyObj= Object.fromEntries(param);
    console.log(bodyObj);
    fs.writeFileSync('person.txt',JSON.stringify(bodyObj));
})
})

const PORT=30001;

server.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
})