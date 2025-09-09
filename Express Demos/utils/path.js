const path = require('path');

module.exports = path.dirname(process.mainModule.filename); // "process.mainModule.filename" points to app.js here