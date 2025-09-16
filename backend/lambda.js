'use strict'
const awsServerlessExpress = require('aws-serverless-express');
const server = require('./server-build/index');
const awsServerlessExpressMiddleware = require('aws-serverless-express/middleware');
const binaryMimeTypes = [
    'application/javascript',
    'application/json',
    'application/octet-stream',
    'application/xml',
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'text/comma-separated-values',
    'text/css',
    'text/html',
    'text/javascript',
    'text/plain',
    'text/text',
    'text/xml',
    'image/x-icon',
    'image/svg+xml',
    'application/x-font-ttf',
    'font/ttf',
    'font/otf',
];
console.log(server);
const appServer = server.handler();
console.log(appServer);
appServer.use(awsServerlessExpressMiddleware.eventContext());
const serverProxy = awsServerlessExpress.createServer(appServer, null, binaryMimeTypes);
console.log('working', serverProxy);
exports.handler = (event, context) =>  awsServerlessExpress.proxy(serverProxy, event, context) 