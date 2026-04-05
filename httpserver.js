// Import the 'http' module from Node.js core library
const http = require('http');
// Create a server using the 'createServer' method
// 'req' represents the incoming request from the client and 'res' represents the response object used to send data back to the client
const server = http.createServer((req, res) => {
if (req.url === '/') {
 res.writeHead(200 );
res.end('Home Page');
} else if (req.url === '/about') {
res.writeHead(200);
res.end('About Page');
 } else {
 res.writeHead(404);
res.end('Page Not Found');
 }
});

// Start the server and make it listen on port 3000, The callback function runs when the server starts successfully
server.listen(3000, () => console.log('Server running on port 3000'));