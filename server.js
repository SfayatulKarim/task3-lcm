
const http = require('http');

function gcd(a, b) {
    while (b !== 0n) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(x, y) {
    return x / gcd(x, y) * y;
}

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    if (req.method !== 'GET') {
        res.end('NaN');
        return;
    }

    const url = new URL(req.url, 'http://localhost');
    const x = url.searchParams.get('x');
    const y = url.searchParams.get('y');

    if (
        !url.pathname.endsWith('/safayatulsamya6448_gmail_com') ||
        !x || !y ||
        !/^[1-9]\d*$/.test(x) ||
        !/^[1-9]\d*$/.test(y)
    ) {
        res.end('NaN');
        return;
    }

    res.end(lcm(BigInt(x), BigInt(y)).toString());
});

const PORT = process.env.PORT || 3000;
server.listen(PORT);


