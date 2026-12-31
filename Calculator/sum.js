const sumRequestHandler=(req,res)=>{
  console.log("in sum request handler",req.url);
const body= [];
    req.on('data',(chunk)=>{
      body.push(chunk);
    });
    req.on('end',()=>{
      const bodtStr= Buffer.concat(body).toString();
      const params= new URLSearchParams(bodtStr);
      const bodyObj= Object.fromEntries(params);
      const result= Number(bodyObj.first) + Number(bodyObj.second); //in bodyObj.first = first is the name of input given in html(input tag)
      res.setHeader('Content-Type', 'text/html');
      res.write(`
              <html>
              <head><title>Result</title></head>
              <body>
              <h1>The Result is ${result}</h1>
              </body>
              </html>`);
     return res.end();
    })
}

exports.sumRequestHandler= sumRequestHandler;