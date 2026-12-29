import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const self=fileURLToPath(import.meta.url);
const fail=m=>{throw Error(m)};
const manifest={inc:{type:'leaf',sig:'i32->i32',effects:[]},double:{type:'leaf',sig:'i32->i32',effects:[]},direct:{type:'leaf',sig:'i32->i32',effects:[]},pair:{type:'host',sig:'i32->i32',children:['inc','double'],effects:[]},nested:{type:'host',sig:'i32->i32',children:['pair','inc'],effects:[]},wrong:{type:'leaf',sig:'string->string',effects:[]},effect:{type:'leaf',sig:'i32->i32',effects:['log']}};
const allow={pair:['inc','double'],nested:['pair','inc','direct']};
function plan(id,stack=[]){
  const m=manifest[id];if(!m)fail('unknown-unit');if(stack.includes(id))fail('cycle');
  if(m.sig!=='i32->i32')fail('incompatible');if(m.effects.length)fail('effect-not-admitted');
  if(m.type==='host')for(const c of m.children){if(!allow[id]?.includes(c))fail('not-admitted');plan(c,[...stack,id])}
  return m;
}
const i32=x=>{if(!Number.isInteger(x)||x< -2147483648||x>2147483647)fail('invalid-input');return x};
// Real Wasm Core binary modules: one (i32)->i32 function, optional imported functions.
const vec=a=>[a.length,...a.flat()],str=s=>[s.length,...Buffer.from(s)],sec=(id,b)=>[id,b.length,...b];
function moduleBytes(imports,body){
  const type=sec(1,[1,0x60,1,0x7f,1,0x7f]);
  const im=imports.length?sec(2,vec(imports.map(n=>[...str('env'),...str(n),0,0]))):[];
  const exp=sec(7,[1,...str('run'),0,imports.length]);
  const code=[0,...body,0x0b];
  return Uint8Array.from([0,97,115,109,1,0,0,0,...type,...im,...sec(3,[1,0]),...exp,...sec(10,[1,code.length,...code])]);
}
function wasm(id){
  const m=plan(id);let bytes,env={};
  if(m.type==='host'){
    m.children.forEach((c,i)=>{env['f'+i]=wasm(c).run});
    bytes=moduleBytes(m.children.map((_,i)=>'f'+i),[0x20,0,...m.children.flatMap((_,i)=>[0x10,i])]);
  }else{
    const bodies={inc:[0x20,0,0x41,1,0x6a],double:[0x20,0,0x41,2,0x6c],direct:[0x20,0,0x41,1,0x6a,0x41,2,0x6c]};
    bytes=moduleBytes([],bodies[id]);
  }
  const instance=new WebAssembly.Instance(new WebAssembly.Module(bytes),{env});
  return instance.exports;
}
function processCall(id,x){
  const r=spawnSync(process.execPath,[self,'--worker',id],{input:JSON.stringify({port:'run',x,manifest,allow}),encoding:'utf8',timeout:15000,maxBuffer:65536});
  if(r.error||r.status!==0)fail('worker-failed');const v=JSON.parse(r.stdout);if(v.error)fail(v.error);return i32(v.out);
}
function worker(id,req){
  const m=plan(id);if(req.port!=='run')fail('not-exported');let x=i32(req.x);
  if(m.type==='host'){for(const c of m.children)x=processCall(c,x);return x}
  if(id==='inc')return (x+1)|0;if(id==='double')return Math.imul(x,2);if(id==='direct')return Math.imul((x+1)|0,2);fail('unknown-unit');
}
if(process.argv[2]==='--worker'){
  try{const req=JSON.parse(readFileSync(0,'utf8'));if(req.manifest)Object.assign(manifest,req.manifest);if(req.allow)Object.assign(allow,req.allow);process.stdout.write(JSON.stringify({out:worker(process.argv[3],req)}))}catch(e){process.stdout.write(JSON.stringify({error:e.message}))}
}else{
  const checks=[];function check(id,expected,fn){let actual;try{actual=fn()}catch(e){actual='error:'+e.message}checks.push({id,expected,actual,pass:JSON.stringify(expected)===JSON.stringify(actual)})}
  for(const [name,invoke] of [['wasm',(id,x)=>wasm(id).run(i32(x))],['process',processCall]]){
    for(const x of [0,-7,2147483647]){
      const want=Math.imul((x+1)|0,2);
      check(name+':pair:'+x,want,()=>invoke('pair',x));
      check(name+':nested:'+x,(want+1)|0,()=>invoke('nested',x));
      check(name+':replace:'+x,want,()=>invoke('direct',x));
    }
    check(name+':invalid-input','error:invalid-input',()=>invoke('pair',1.5));
    check(name+':bad-signature','error:incompatible',()=>invoke('wrong',1));
    check(name+':effect','error:effect-not-admitted',()=>invoke('effect',1));
    const old=manifest.nested.children,oldAllow=allow.nested;manifest.nested.children=['direct','inc'];allow.nested=['direct','inc'];
    check(name+':replace-in-host',17,()=>invoke('nested',7));manifest.nested.children=old;allow.nested=oldAllow;
    const prev=allow.nested;allow.nested=['inc'];check(name+':admission','error:not-admitted',()=>invoke('nested',0));allow.nested=prev;
  }
  check('wasm:only-run-export',['run'],()=>Object.keys(wasm('nested')));
  check('wasm:native-link-type','LinkError',()=>{/* independently compile a function with (i64)->i32, body i32.const 0 */ const wrongType=Uint8Array.from([0,97,115,109,1,0,0,0,1,6,1,0x60,1,0x7e,1,0x7f,3,2,1,0,7,7,1,3,114,117,110,0,0,10,6,1,4,0,0x41,0,0x0b]);try{const f=new WebAssembly.Instance(new WebAssembly.Module(wrongType)).exports.run;new WebAssembly.Instance(new WebAssembly.Module(moduleBytes(['f0'],[0x20,0,0x10,0])),{env:{f0:f}});return 'accepted'}catch(e){return e.name}});
  check('process:hidden-port','not-exported',()=>JSON.parse(spawnSync(process.execPath,[self,'--worker','nested'],{input:JSON.stringify({port:'inc',x:1}),encoding:'utf8'}).stdout).error);
  const result={engine:process.version,sourceSha256:createHash('sha256').update(readFileSync(self)).digest('hex'),assertions:checks.length,passed:checks.filter(c=>c.pass).length,checks};console.log(JSON.stringify(result,null,2));if(result.passed!==result.assertions)process.exitCode=1;
}
