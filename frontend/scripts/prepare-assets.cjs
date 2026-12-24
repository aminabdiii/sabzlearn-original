const { copyFileSync } = require('node:fs');
const { join } = require('node:path');

copyFileSync(
   require.resolve('preline/dist/preline.js'),
   join(__dirname, '..', 'vendor', 'preline.js')
);
