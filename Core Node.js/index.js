const http = require('http');
const routes = require('./routes');
// Udemy - Node js course

// Started with Video no 34 - Redirecting reuests, 35 - Parsing request bodies & 36 - Understanding event driven code execution

// Core Node.js - req-res handling
const server = http.createServer(routes).listen(3001, () => {
    console.log('Server is listening on port 3001');
});