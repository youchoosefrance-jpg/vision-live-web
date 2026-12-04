const fs=require('fs'),crypto=require('crypto');
function hashes(html){html=html.replaceAll('\r\n','\n');let n=0;return html.replace(/script-src ((?:'sha256-[^']+'\s*)+)/,()=>{const scripts=[...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([^]*?)<\/script>/g)];return 'script-src '+scripts.map(m=>"'sha256-"+crypto.createHash('sha256').update(m[1]).digest('base64')+"'").join(' ')+' '})}
const scriptHashes=hashes;
hashes=function(html){html=scriptHashes(html);const style=html.match(/<style[^>]*>([^]*?)<\/style>/)[1];return html.replace(/style-src 'sha256-[^']+'/ ,"style-src 'sha256-"+crypto.createHash('sha256').update(style).digest('base64')+"'");};
module.exports={hashes};if(require.main===module)fs.writeFileSync('index.html',hashes(fs.readFileSync('index.html','utf8')));
