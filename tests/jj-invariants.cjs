const fs=require('fs'),cp=require('child_process'),crypto=require('crypto'),assert=require('assert/strict');
const normalize=s=>s.replaceAll('\r\n','\n');
const old=normalize(cp.execFileSync('git',['show','53455cc:spectateur-v8.html'],{encoding:'utf8'})),html=normalize(fs.readFileSync('spectateur-v8.html','utf8'));
const script=s=>s.match(/<script id="vision-app">([^]*?)<\/script>/)[1];assert.equal(script(old),script(html));
assert.equal(require('./csp.cjs').hashes(html),html);assert.ok(!html.includes("'unsafe-inline'"));assert.equal(html.match(/<meta name="vision-anon-key" content="([^"]+)"/)[1],'__CLE_PUBLIQUE_ANON__');
const external=s=>[...s.matchAll(/<script src="([^"]+)" integrity="([^"]+)"/g)].map(m=>m.slice(1));assert.deepEqual(external(old),external(html));
const evidence={base:'53455cc4d9c6d157bd73656953a65a3d29166350',applicationScriptIdenticalAfterLfNormalization:true,applicationScriptSha256:crypto.createHash('sha256').update(script(html)).digest('hex'),cspHashesVerified:true,externalScriptsAndSriUnchanged:true,publicKey:'placeholder',network:'browser test requests intercepted; no live service'};
fs.writeFileSync('docs/jj/invariants.json',JSON.stringify(evidence,null,2)+'\n');console.log(JSON.stringify(evidence));
