import { createServer } from 'node:http';

const page = '<!doctype html><title>Clobbered</title><button>Save</button><script>window.Map = 1;</script>';
createServer((_, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(page);
}).listen(Number(process.env.PORT));
