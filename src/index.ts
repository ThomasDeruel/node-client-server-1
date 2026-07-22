import fs from 'node:fs/promises';
import http from 'node:http';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = http.createServer(async (req, res) => {
    let path = `${__dirname}/public/`;

    switch (req.url) {
        case '/':
            path += 'index.html';
            res.statusCode = 200;
            break;
        case '/about':
            path += 'about.html';
            res.statusCode = 200;

            break;
        default:
            path += '404.html';
            res.statusCode = 404;
    }

    res.setHeader('Content-type', 'text/html; charset=utf-8');
    try {
        const [template, content] = await Promise.all([
            fs.readFile(`${__dirname}/public/template.html`, 'utf8'),
            fs.readFile(path, 'utf8'),
        ]);

        const html = template.replace('{{render}}', content);

        res.end(html);
    } catch (err) {
        console.log(err);
        res.end('Erreur serveur');
    }
});

server.listen(3020, '127.0.0.1', () => {
    console.log('listening to', '127.0.0.1:3020');
});
