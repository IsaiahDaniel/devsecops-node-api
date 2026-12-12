// First Implementation of the DevSecOps API - Without Testing
// const http = require('http');

// const PORT = process.env.PORT || 3000;

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'application/json'
//     });

//     res.end(JSON.stringify({
//         message: 'DevSecOps API is running!',
//         status: 'healthy'
//     }));
// });

// server.listen(PORT, '0.0.0.0', () => {
//     console.log(`Server running on port ${PORT}`);
// });

// module.exports = server;


const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
        message: 'DevSecOps API is running!',
        status: 'healthy'
    }));
});

// Start the server only when this file is executed directly.
if (require.main === module) {
    server.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = server;
