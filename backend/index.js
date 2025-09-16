import fs from 'fs';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from '../src/shell.jsx';
import { StaticRouter } from "react-router-dom/server";
import * as express from 'express'
import {JSDOM} from 'jsdom';
import TestApp from '../src/components/shared/test.jsx';


const dom = new JSDOM();
global.window = dom.window;
global.document = dom.window.document;
import path from'path';
const run = () => {
  const PORT = process.env.PORT || 3020;

  const appServer = express();
  appServer.use(express.static(path.join(__dirname,'./../dist')));
  
appServer.get('*', (req, res) => {
  const app = ReactDOMServer.renderToString(
    <StaticRouter location={req.url}>
  <App />
  </StaticRouter>
);
const indexFile = path.resolve(__dirname, './../dist/index.html');
fs.readFile(indexFile, 'utf8', (err, data) => {
  console.log('error', err);
  console.log(data);
  if (err) {
    console.error('Something went wrong:', err);
    return res.status(500).send('Oops, better luck next time!');
  }
  
  return res.send(
    data.replace('<div id="root"></div>', `<div id="root">${app}</div>`)
    );
  });
});
appServer.listen(PORT, () => {
console.log(`Server is listening on port ${PORT}`);
});
return appServer;
}

exports.handler = () =>  run();
