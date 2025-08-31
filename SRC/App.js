// Load the HTTP module
const http = require('http');

// Define the server and its behavior
const server = http.createServer((req, res) => {
  res.statusCode = 200; // OK
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, Din! Your Node.js server is running.\n');
});

// Choose a port to listen on
const PORT = 3000;

// Start the server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

Function WebGL2RenderingContext greet good evening

function multiply(a, b){
    return a * b;

function sum(a, b){
    return a + b;
}