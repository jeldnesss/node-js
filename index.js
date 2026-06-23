const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');

    const hello = url.searchParams.get('hello');
    const hasUsers = url.searchParams.has('users');
    const paramsCount = [...url.searchParams.keys()].length;

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    if (paramsCount > 0 && !hello && !hasUsers) {
        res.statusCode = 500;
        return res.end('');
    }

    if (hello !== null) {
        if (hello === '') {
            res.statusCode = 400;
            return res.end('Enter a name');
        }

        res.statusCode = 200;
        return res.end(`Hello, ${hello}.`);
    }

    if (hasUsers) {
        fs.readFile('./data/users.json', 'utf-8', (err, data) => {
            if (err) {
                res.statusCode = 500;
                return res.end('Error reading file');
            }

            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(data);
        });
        return;
    }

    if (paramsCount === 0) {
        res.statusCode = 200;
        return res.end('Hello, World!');
    }
});

server.listen(3003, '127.0.0.1', () => {
    console.log('Server running at http://127.0.0.1:3003');
});