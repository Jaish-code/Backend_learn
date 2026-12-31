const http = require('http');

const server= http.createServer((req,res)=>{
    console.log(req.url, req.method, req.header)
    if(req.url === '/'){
    res.write('<html>')
    res.write('<head> <title>Nav Bar</title></head>')
    res.write('<body><div class="container">')
    res.write(' <a href="/">Home</a>')
    res.write(' <a href="/men">Men</a>')
    res.write(' <a href="/women">Women</a>')
    res.write(' <a href="/kids">Kids</a>')
    res.write(' <a href="/cart">Cart</a>')
    res.write('</html>')
    res.end();
}
else if(req.url.toLowerCase() === '/men' && req.method === 'GET'){
    res.write('<html>')
    res.write('<head> <title>Men</title></head>')
    res.write('<body><h1>Welocome To Men Section</h1></body>')
    res.write('</html>')
    res.end();
}
else if(req.url.toLowerCase() === '/women' && req.method === 'GET'){
    res.write('<html>')
    res.write('<head> <title>Women Section</title></head>')
    res.write('<body><h1>Welocome To women Section</h1></body>')
    res.write('</html>')
    res.end();
}
else if(req.url.toLowerCase() === '/kids' && req.method === 'GET'){
    res.write('<html>')
    res.write('<head> <title>Kids Section</title></head>')
    res.write('<body><h1>Welocome To Kids Section</h1></body>')
    res.write('</html>')
    res.end();
}
else if(req.url.toLowerCase() === '/cart' && req.method === 'GET'){
    res.write('<html>')
    res.write('<head> <title>Cart Section</title></head>')
    res.write('<body><h1>Welocome To Cart Section</h1></body>')
    res.write('</html>')
    res.end();
}
});

const PORT= 3001;
server.listen(PORT, ()=>{
    console.log(`The server is running at http://localhost:${PORT}`);
})