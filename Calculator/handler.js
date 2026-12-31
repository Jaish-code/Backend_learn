const {sumRequestHandler}= require('./sum');

const requestHandler= (req, res) => {
  if (req.url.toLowerCase() === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
            <html>
            <head><title>Calculator</title></head>
            <body>
            <h1>Welcome To calculator</h1><a href="/calculation">
  <button>Lets Calculate</button></a>
            </body>
            </html>`);
  return  res.end();
  }
  else if(req.url.toLowerCase() === '/calculation'){
    res.setHeader('Content-Type', 'text/html');
    res.write(` <html>
            <head><title>Calculation</title></head>
            <body>
            <form action="/result" method="POST">
            <label for="num1">Enter 1st number</label>
            <input type="number" id="num1" name="first" required>
            <label for="num2">Enter 2nd number</label>
            <input type="number" id="num2" name="second" required>
            <br><br>
            <button type="submit">Submit</button>
            </form>
            </body>
            </html>`)
           return res.end();
  }
  else if(req.url.toLowerCase() === '/result' && req.method === 'POST'){
    return sumRequestHandler(req,res);
}
 res.setHeader('Content-Type', 'text/html');
    res.write(`
            <html>
            <head><title>Error</title></head>
            <body>
            <h1>404 Page Not Found</h1><a href="/">
  <button>Go Home</button></a>
            </body>
            </html>`);
            res.end();
}
exports.requestHandler = requestHandler;