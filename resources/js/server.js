// Этот файл должен запускаться отдельно: node server.js
const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const requestData = JSON.parse(body);
                let response;
                
                switch(requestData.action) {
                    case 'ping':
                        response = { status: 'success', message: 'pong' };
                        break;
                    case 'echo':
                        response = { status: 'success', echoed: requestData.message };
                        break;
                    case 'time':
                        response = { status: 'success', time: new Date().toISOString() };
                        break;
                    default:
                        response = { status: 'error', message: 'Unknown action' };
                }
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(response));
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: error.message }));
            }
        });
    } else {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
});

server.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});