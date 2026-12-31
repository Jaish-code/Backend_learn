const http= require('http');

const server= http.createServer((req,res)=>{
   
    console.log(req.url, req.method, req.headers); //these are Request Objects
    
    // process.exit(); it automatically kill the server
    
    //Sending response
    // res.setHeader('Content-Type', 'text/html');
    // res.write('<html>')
    // res.write('<head><title>Complete Coding</title></head>');
    // res.write('<body><h1>Welcome To Lerning server</h1></body>');
    // res.write('</html>');
    // res.end();

    //Rounting Requests
    if(req.url=== '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Choding</title></head>');
        res.write('<body><h1>Page 1 =="/"</h1></body>');
        res.write('</html>');
        return res.end(); //mtlb response yahi khatam ho jaye agr return nhi kiya to aage wali condition run hogi or usme setHeader hai to baar baar header set nhi hota
    }
    else if(req.url=== '/products'){
         res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Products</title></head>');
        res.write('<body><h1>Page 2 =="products"</h1></body>');
        res.write('</html>');
        return res.end();
    }
     res.setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1>Welcome To Lerning server</h1></body>');
    res.write('</html>');
    res.end();
});

const PORT=3001;
server.listen(PORT, ()=>{
    console.log(`server is runnig at http://localhost:${PORT}`)
})
