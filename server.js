
const http = require('http');

const email = 'safayatulsamya6448_gmail_com';

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(x, y) {
    return (x / gcd(x, y)) * y;
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.writeHead(405, {'Content-Type': 'text/plain'});
        return res.end('NaN');
    }

    const url = new URL(req.url, 'http://localhost');

    if (!url.pathname.endsWith('/' + email)) {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        return res.end('NaN');
    }

    const x = url.searchParams.get('x');
    const y = url.searchParams.get('y');

    res.writeHead(200, {'Content-Type': 'text/plain'});

    if (!x || !y || !/^[1-9]\d*$/.test(x) || !/^[1-9]\d*$/.test(y)) {
        return res.end('NaN');
    }

    try {
        res.end(lcm(BigInt(x), BigInt(y)).toString());
    } catch {
        res.end('NaN');
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT);

const http = require('http');

const email = 'safayatulsamya6448_gmail_com';

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(x, y) {
    return (x / gcd(x, y)) * y;
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.writeHead(405, {'Content-Type': 'text/plain'});
        return res.end('NaN');
    }

    const url = new URL(req.url, 'http://localhost');

    if (!url.pathname.endsWith('/' + email)) {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        return res.end('NaN');
    }

    const x = url.searchParams.get('x');
    const y = url.searchParams.get('y');

    res.writeHead(200, {'Content-Type': 'text/plain'});

    if (!x || !y || !/^[1-9]\d*$/.test(x) || !/^[1-9]\d*$/.test(y)) {
        return res.end('NaN');
    }

    try {
        res.end(lcm(BigInt(x), BigInt(y)).toString());
    } catch {
        res.end('NaN');
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT);
