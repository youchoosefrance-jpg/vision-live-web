const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const read=x=>fs.readFileSync(__dirname+'/'+x,'utf8').replaceAll('\r\n','\n')
const v=read('vision-vote.js'),h=read('spectateur-v8.html')
const hash=(x,a)=>crypto.createHash(a).update(x).digest('base64')
const js=h.match(/<script(?![^>]*\bsrc=)[^>]*>([^]*?)<\/script>/)[1]
new Function(js)
assert(h.includes('src="./vision-vote.js" integrity="sha384-'+hash(v,'sha384')+'"'))
assert(h.includes("'sha256-"+hash(js,'sha256')+"'"))
assert(!/vote\.voter|votes\.choose/.test(v+h))
const {createVisionVote,renderVisionVote}=require('./vision-vote.js')
let state
const w=createVisionVote({request:async a=>{assert.equal(a,'vote.etat');return {ok:true,vote:{id:'x',direct:'d',options:['AA','BB'],pourcents:[50,50],reste_ms:20000,ferme:false,mon_choix:null}}},render:x=>state=x,schedule:()=>0})
assert.equal(w.choose,undefined);w.start('d')
setImmediate(()=>{assert.equal(state.vote.reste_ms,20000);const tags=[];renderVisionVote({createElement:t=>{tags.push(t);return {setAttribute(){}}}},{replaceChildren(){},append(){}},state);assert(!tags.includes('button'));console.log('SRI CSP lecture 20s OK')})
