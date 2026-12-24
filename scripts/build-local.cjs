const { copyFileSync, cpSync, mkdirSync } = require('node:fs');
const path = require('node:path');

// Give Yarn a local package containing only the same files consumers get from npm.
const destination = path.resolve(__dirname, '../dist/mooskin');
mkdirSync(destination, { recursive: true });
copyFileSync(path.resolve(__dirname, '../package.json'), path.join(destination, 'package.json'));
cpSync(path.resolve(__dirname, '../lib'), path.join(destination, 'lib'), { recursive: true });
