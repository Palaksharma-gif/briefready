// Run: node tests/run-tests.js  (loads the analysis engine from ../index.html)
const fs=require('fs');
const js=fs.readFileSync(__dirname+'/../index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const analyze=new Function(js.slice(js.indexOf('const esc'),js.indexOf('function render'))+';return analyze')();
let fail=0;
require('./cases.js').forEach(([t,exp],n)=>{
  const got=new Set(analyze(t).map(i=>i.s[0]+':'+i.tp+(i.q?':'+i.q.toLowerCase():'')));
  exp.forEach(e=>{const neg=e[0]=='!',k=neg?e.slice(1):e;if(got.has(k)==neg){fail++;console.log('FAIL #'+(n+1),JSON.stringify(t),e)}});
});
console.log(fail?fail+' expectation(s) failed':'All '+require('./cases.js').length+' cases passed');process.exit(fail?1:0);
