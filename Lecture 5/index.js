const http = require('http');
const fs= require('fs');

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
else if(req.url.toLowerCase() === '/submit-details' && req.method === "POST"){
    fs.writeFileSync('user.txt','Jaish Khan');
    res.statusCode=302;
    res.setHeader('location', '/');
}
res.setHeader('Content-Type', 'text/html');
res.write(`<html>
        <head><title>Complete coding</title><head>
        <body><h1>Like Share Subscribe</h1></body>
        </html>`);
        res.end();
});

const PORT=30001;

server.listen(PORT,()=>{
    console.log(`server is runnig at http://localhost:${PORT}`);
})