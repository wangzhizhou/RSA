// Experiment 03 — bounded composition semantics, not a production runtime.
function experiment(){
  // Finite deterministic, single-input/output, sequential composition profile.
  // No arbitrary executable plugin code: all leaves are finite transition tables.
  const fail=(s)=>{throw Error(s)};
  const unique=a=>[...new Set(a)].sort();
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const subset=(a,b)=>a.every(x=>b.includes(x));
  const domain=a=>Array.isArray(a)&&a.length>0&&a.every(x=>typeof x==="string")&&new Set(a).size===a.length;
  const sameDomain=(a,b)=>equal(unique(a),unique(b));
  const leaf=(id,input,output,rows)=>({kind:"leaf",id,input,output,rows});
  const composite=(id,children,allowed,ceiling)=>({kind:"composite",id,children,allowed,ceiling});
  function compile(u,ancestors=new Set()){
    if(!u||typeof u.id!=="string"||!u.id)fail("identity");
    if(ancestors.has(u))fail("containment-cycle");
    const path=new Set(ancestors);path.add(u);
    if(u.kind==="leaf"){
      if(!domain(u.input)||!domain(u.output)||!Array.isArray(u.rows))fail("domain");
      const table=new Map();
      for(const r of u.rows){
        if(!u.input.includes(r.in)||!u.output.includes(r.out)||table.has(r.in)||!Array.isArray(r.effects)||r.effects.some(x=>typeof x!=="string"))fail("invalid-table");
        table.set(r.in,{out:r.out,effects:[...r.effects]});
      }
      if(table.size!==u.input.length)fail("non-total");
      return {id:u.id,input:[...u.input],output:[...u.output],effects:unique(u.rows.flatMap(x=>x.effects)),depth:0,run:x=>{if(!table.has(x))fail("outside-domain");const r=table.get(x);return {out:r.out,effects:[...r.effects]}}};
    }
    if(u.kind!=="composite"||!Array.isArray(u.children)||!u.children.length||!Array.isArray(u.allowed)||!Array.isArray(u.ceiling)||[...u.allowed,...u.ceiling].some(x=>typeof x!=="string"))fail("invalid-composite");
    const ids=u.children.map(c=>c?.id);
    if(new Set(ids).size!==ids.length)fail("duplicate-child-id");
    if(!subset(ids,u.allowed))fail("extension-not-admitted");
    const cs=u.children.map(c=>compile(c,path));
    for(let i=1;i<cs.length;i++)if(!subset(cs[i-1].output,cs[i].input))fail("incompatible-binding");
    const effects=unique(cs.flatMap(c=>c.effects));
    if(!subset(effects,u.ceiling))fail("effect-ceiling");
    return {id:u.id,input:cs[0].input,output:cs.at(-1).output,effects,depth:1+Math.max(...cs.map(c=>c.depth)),
      run:x=>{let out=x,trace=[];for(const c of cs){const r=c.run(out);out=r.out;trace.push(...r.effects)}return {out,effects:trace}}};
  }
  // Public boundary is exactly one run endpoint. Internal topology is not in it.
  const boundary=c=>({input:unique(c.input),output:unique(c.output),effects:unique(c.effects),exports:["run"]});
  function invoke(c,port,x){if(port!=="run")fail("not-exported");return c.run(x)}
  function equivalent(a,b){
    if(!equal(boundary(a),boundary(b)))return false;
    return a.input.every(x=>equal(a.run(x),b.run(x)));
  }
  function replace(host,index,candidate){
    if(host.kind!=="composite")fail("not-host");
    if(!host.children[index])fail("slot");
    const before=compile(host.children[index]),after=compile(candidate);
    if(!equivalent(before,after))fail("contract-mismatch");
    // Admission stays independent from behavioral equivalence.
    const next={...host,children:host.children.map((x,i)=>i===index?candidate:x)};
    compile(next);return next;
  }
  const rows=(a,b,e=[])=>a.map((x,i)=>({in:x,out:b[i],effects:e}));
  const bits=["0","1"], words=["zero","one"];
  const invert=leaf("invert",bits,bits,rows(bits,["1","0"]));
  const encode=leaf("encode",bits,words,rows(bits,words,["log"]));
  const decode=leaf("decode",words,bits,rows(words,bits));
  const direct=leaf("direct",bits,words,rows(bits,["one","zero"],["log"]));
  const inner=composite("inner",[invert,encode],["invert","encode"],["log"]);
  const outer=composite("outer",[inner,decode],["inner","decode"],["log"]);
  const top=composite("top",[outer,encode],["outer","encode"],["log"]);
  const host=composite("host",[direct,decode],["direct","inner","decode"],["log"]);
  const results=[];
  const check=(id,expected,fn)=>{let actual;try{actual=fn()}catch(e){actual="error:"+e.message}results.push({id,expected,actual,pass:equal(expected,actual)})};
  const run=(u,x)=>compile(u).run(x);
  check("C01-leaf", {out:"1",effects:[]},()=>run(invert,"0"));
  check("C02-compose", {out:"one",effects:["log"]},()=>run(inner,"0"));
  check("C03-compose-second-input", {out:"zero",effects:["log"]},()=>run(inner,"1"));
  check("C04-nest-depth-2", {out:"1",effects:["log"]},()=>run(outer,"0"));
  check("C05-nest-depth-3", {out:"one",effects:["log","log"]},()=>run(top,"0"));
  check("C06-depth",3,()=>compile(top).depth);
  check("C07-boundary", {input:bits,output:["one","zero"],effects:["log"],exports:["run"]},()=>boundary(compile(inner)));
  check("C08-hidden-child", "error:not-exported",()=>invoke(compile(inner),"invert","0"));
  check("C09-outside-domain", "error:outside-domain",()=>invoke(compile(inner),"run","2"));
  check("C10-exhaustive-equivalence",true,()=>equivalent(compile(inner),compile(direct)));
  check("C11-substitute-whole-host",true,()=>equivalent(compile(host),compile(replace(host,0,inner))));
  const wrong=leaf("wrong",bits,words,rows(bits,words,["log"]));
  check("C12-same-signature-different-output",false,()=>equivalent(compile(direct),compile(wrong)));
  check("C13-reject-substitution", "error:contract-mismatch",()=>replace({...host,allowed:[...host.allowed,"wrong"]},0,wrong));
  const differentTrace=leaf("trace",bits,words,rows(bits,["one","zero"],["log","log"]));
  check("C14-same-effect-set-different-trace",false,()=>equivalent(compile(direct),compile(differentTrace)));
  check("C15-unapproved-extension","error:extension-not-admitted",()=>replace({...host,allowed:["direct","decode"]},0,inner));
  check("C16-incompatible","error:incompatible-binding",()=>compile(composite("bad",[encode,invert],["encode","invert"],["log"])));
  check("C17-denied-effect","error:effect-ceiling",()=>compile({...inner,ceiling:[]}));
  check("C18-nested-effect-no-escalation","error:effect-ceiling",()=>compile({...outer,ceiling:[]}));
  check("C19-inner-effect-no-escalation","error:effect-ceiling",()=>compile({...outer,children:[{...inner,ceiling:[]},decode]}));
  check("C20-non-total","error:non-total",()=>compile(leaf("bad",bits,bits,[{in:"0",out:"1",effects:[]}])));
  check("C21-out-of-range","error:invalid-table",()=>compile(leaf("bad",bits,bits,rows(bits,["1","2"]))));
  check("C22-duplicate-child-id","error:duplicate-child-id",()=>compile(composite("bad",[invert,invert],["invert"],[])));
  check("C23-cycle","error:containment-cycle",()=>{const c=composite("cycle",[],["cycle"],[]);c.children=[c];return compile(c)});
  check("C24-arbitrary-finite-depth",64,()=>{let c=invert;for(let i=1;i<=64;i++)c=composite("n"+i,[c],[c.id],[]);const x=compile(c);if(!equal(x.run("0"),{out:"1",effects:[]}))fail("behavior");return x.depth});
  // Independent membership/lifecycle transition model; no actual process control.
  function detach(state,parent,child){return {...state,membership:state.membership.filter(e=>!(e[0]===parent&&e[1]===child))}}
  function destroy(state,actor,child){if(!state.destroyGrants.some(e=>e[0]===actor&&e[1]===child))fail("no-destroy-authority");if(state.membership.some(e=>e[1]===child))fail("live-membership");return {...state,live:state.live.filter(x=>x!==child)}}
  const shared={membership:[["P","X"],["Q","X"]],live:["X"],destroyGrants:[["owner","X"]]};
  check("C25-detach-preserves-other-membership",[["Q","X"]],()=>detach(shared,"P","X").membership);
  check("C26-detach-preserves-liveness",["X"],()=>detach(shared,"P","X").live);
  check("C27-host-not-destroy-authority","error:no-destroy-authority",()=>destroy(shared,"P","X"));
  check("C28-owner-with-live-membership","error:live-membership",()=>destroy(shared,"owner","X"));
  check("C29-explicit-destroy-after-detach",[],()=>destroy(detach(detach(shared,"P","X"),"Q","X"),"owner","X").live);
  check("C30-valid-parts-not-always-composable",true,()=>{compile(encode);compile(invert);try{compile(composite("bad",[encode,invert],["encode","invert"],["log"]));return false}catch(e){return e.message==="incompatible-binding"}});
  return {summary:{assertions:results.length,passed:results.filter(x=>x.pass).length},results,fixtures:{invert,encode,decode,direct,inner,outer,top,host,shared}};
}
const o=experiment();
console.log(JSON.stringify({summary:o.summary,results:o.results},null,2));
if(o.summary.passed!==o.summary.assertions)process.exitCode=1;
