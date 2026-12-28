// The approved redesign uses directly served static files, with no bundler.
const fs = require('node:fs');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
process.chdir(__dirname);
for (const file of ['index.html','app.css','app.js','data.js','logo.jpeg']) {
  if (!fs.existsSync(file)) throw new Error('Missing file: ' + file);
}
execFileSync(process.execPath, ['--check', 'app.js'], {stdio:'inherit'});
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync('data.js','utf8'),ctx,{filename:'data.js'});
const properties=ctx.window.PROPERTIES;
if (!Array.isArray(properties) || !properties.length) throw new Error('No properties');
for(const p of properties) for(const image of [p.image,...p.photos.map(x=>x.image)]) {
  if (!fs.existsSync(image)) throw new Error('Missing property photo: '+image);
}
console.log('Static website ready: '+properties.length+' property listings.');
