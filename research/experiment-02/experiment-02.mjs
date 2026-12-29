// Experiment 02: synthetic comparison; run with Node.js
function experiment(){
  // Independent queries over two concrete data representations of synthetic source facts.
  const F=[
  ["SC-01","browser","ext","hosts","t1","yes"],["SC-01","ext","site","read","t1","deny"],
  ["SC-02","paper","A","hosts","t1","yes"],["SC-02","paper","B","hosts","t1","yes"],["SC-02","B","A","depends","t1","yes"],["SC-02","A","B","contains","t1","no"],
  ["SC-03","host","client","hosts","t1","yes"],["SC-03","client","remote","session","t1","yes"],["SC-03","remote","tool","exposes","t1","yes"],
  ["SC-04","C1","X","contains","t0","yes"],["SC-04","C2","X","contains","t0","yes"],["SC-04","C1","X","contains","t1","no"],["SC-04","C2","X","contains","t1","yes"],
  ["SC-05","I1","D","instanceOf","t1","yes"],["SC-05","I2","D","instanceOf","t1","yes"],
  ["SC-06","K","X","contains","t1","yes"],["SC-06","X","p","exposes","t1","yes"],["SC-06","X","q","exposes","t1","yes"],["SC-06","K","p","exposes","t1","yes"],["SC-06","K","q","exposes","t1","no"],
  ["SC-07","service","api","interface","t1","yes"],
  ["SC-08","paper","A","hosts","t1","yes"],["SC-08","paper","B","hosts","t1","yes"],["SC-08","A","B","depends","t1","yes"],["SC-08","B","A","depends","t1","yes"],["SC-08","paper","cycle","load","t1","reject"],
  ["SC-09","import","export","compatible","t1","no"],["SC-09","proposal","result","compose","t1","reject"],
  ["SC-10","browser","ext","hosts","t1","yes"],
  ["CONFLICT","E","W","read","t1","allow"],["CONFLICT","E","W","read","t1","deny"],
  ["CYCLE","A","B","contains","t1","yes"],["CYCLE","B","A","contains","t1","yes"],
  ["SCOPE","E","W","read","t0","allow"],["SCOPE","E","W","read","t1","deny"]
  ];
  // Source facts: [case, subject, target, predicate, scope, result].
  // All identifiers local to case. Objects may denote endpoints, definitions,
  // operations or resources, not necessarily running units.
  const Q=[
  ["SC-01","browser","ext","hosts","t1","yes"],["SC-01","ext","site","read","t1","deny"],
  ["SC-02","B","A","depends","t1","yes"],["SC-02","A","B","contains","t1","no"],["SC-02","paper","B","hosts","t1","yes"],
  ["SC-03","client","remote","session","t1","yes"],["SC-03","host","remote","stop","t1","unknown"],["SC-03","client","tool","invoke","t1","unknown"],
  ["SC-04","C2","X","contains","t1","yes"],["SC-04","C1","X","contains","t1","no"],["SC-04","C1","X","destroy","t1","unknown"],["SC-04","C1","X","contains","t0","yes"],
  ["SC-05","I1","D","instanceOf","t1","yes"],["SC-05","I2","D","instanceOf","t1","yes"],
  ["SC-06","K","p","exposes","t1","yes"],["SC-06","K","q","exposes","t1","no"],["SC-06","X","q","exposes","t1","yes"],
  ["SC-07","service","api","interface","t1","yes"],["SC-07","observer","service","stop","t1","unknown"],
  ["SC-08","paper","cycle","load","t1","reject"],["SC-09","import","export","compatible","t1","no"],["SC-09","proposal","result","compose","t1","reject"],
  ["SC-10","ext","site","read","t1","unknown"],["CONFLICT","E","W","read","t1","conflict"],["SCOPE","E","W","read","t0","allow"],["SCOPE","E","W","read","t1","deny"],["SCOPE","E","W","read","t2","unknown"]
  ];
  const rsa={schema:"candidate-0",observations:F.map(([caseId,subject,target,relation,scope,value])=>({caseId,subject,target,relation,scope,value}))};
  // Acme structural vocabulary: systems, components, ports, connectors, roles,
  // attachments and typed properties. JSON object projection, not Acme ADL.
  const acme={family:"ObservedRelations",systems:{}};
  for(const [id,s,o,p,t,v] of F){
    const sys=acme.systems[id]??={components:{},connectors:{},attachments:[]};
    for(const k of [s,o]) sys.components[k]??={ports:{}};
    const k="r"+Object.keys(sys.connectors).length;
    sys.components[s].ports[k+"s"]={};sys.components[o].ports[k+"o"]={};
    sys.connectors[k]={roles:{source:{},target:{}},properties:{predicate:{type:"string",value:p},scope:{type:"string",value:t},result:{type:"string",value:v}}};
    sys.attachments.push({component:s,port:k+"s",connector:k,role:"source"},{component:o,port:k+"o",connector:k,role:"target"});
  }
  function rq(m,id,s,o,p,t){
    const vals=new Set(m.observations.filter(x=>x.caseId===id&&x.subject===s&&x.target===o&&x.relation===p&&x.scope===t).map(x=>x.value));
    return vals.size===0?"unknown":vals.size===1?[...vals][0]:"conflict";
  }
  function aq(m,id,s,o,p,t){
    const sys=m.systems[id]; if(!sys)return "unknown";
    let result="unknown";
    for(const [k,c] of Object.entries(sys.connectors)){
      if(c.properties.predicate.value!==p||c.properties.scope.value!==t)continue;
      const a=sys.attachments.filter(x=>x.connector===k);
      const src=a.find(x=>x.role==="source"),dst=a.find(x=>x.role==="target");
      if(!src||!dst||src.component!==s||dst.component!==o)continue;
      if(!sys.components[s]?.ports[src.port]||!sys.components[o]?.ports[dst.port])throw Error("dangling attachment");
      const v=c.properties.result.value;
      if(result==="unknown")result=v;else if(result!==v)result="conflict";
    }return result;
  }
  function observedCycle(nodes,query,id,p,t){
    const visiting=new Set(),done=new Set();
    function visit(x){if(visiting.has(x))return true;if(done.has(x))return false;visiting.add(x);
      for(const y of nodes)if(query(id,x,y,p,t)==="yes"&&visit(y))return true;
      visiting.delete(x);done.add(x);return false;}
    return nodes.some(visit);
  }
  const results=Q.map(([id,s,o,p,t,expected])=>({id,question:[s,o,p,t],expected,rsa:rq(rsa,id,s,o,p,t),acme:aq(acme,id,s,o,p,t)}));
  for(const [id,p,t,expected] of [["SC-04","contains","t1",false],["SC-08","depends","t1",true],["SC-08","contains","t1",false],["CYCLE","contains","t1",true]]){
    const rn=[...new Set(rsa.observations.filter(x=>x.caseId===id).flatMap(x=>[x.subject,x.target]))];
    const an=Object.keys(acme.systems[id].components);
    results.push({id,question:["observed-cycle",p,t],expected,rsa:observedCycle(rn,(...a)=>rq(rsa,...a),id,p,t),acme:observedCycle(an,(...a)=>aq(acme,...a),id,p,t)});
  }
  // Resource experiment: exclusive capacity in one named scope; positive
  // reservations are fixture facts, not native scheduler guarantees.
  const reservations=[{resource:"disk",scope:"t1",capacity:10,claims:[6,5]},{resource:"disk",scope:"t2",capacity:10,claims:[6,4]}];
  const ra={resources:reservations};
  const aa={systems:Object.fromEntries(reservations.map(x=>[x.scope,{components:{disk:{properties:{capacity:{type:"int",value:x.capacity}}}},connectors:Object.fromEntries(x.claims.map((v,i)=>["claim"+i,{properties:{amount:{type:"int",value:v}}}]))}]))};
  for(const [t,expected] of [["t1","reject"],["t2","accept"]]){
    const a=ra.resources.find(x=>x.scope===t),b=aa.systems[t];
    results.push({id:"SC-09-resource",question:[t],expected,rsa:a.claims.reduce((x,y)=>x+y,0)>a.capacity?"reject":"accept",acme:Object.values(b.connectors).reduce((x,y)=>x+y.properties.amount.value,0)>b.components.disk.properties.capacity.value?"reject":"accept"});
  }
  // Controlled pairs: if dropping a semantic field makes two distinct worlds
  // identical despite different answers, that information is needed for this task.
  const pairs=[
    ["subject",["a","x","hosts","t1","yes"],["b","x","hosts","t1","yes"]],
    ["target",["a","x","hosts","t1","yes"],["a","y","hosts","t1","yes"]],
    ["relation",["a","x","hosts","t1","yes"],["a","x","contains","t1","yes"]],
    ["scope",["a","x","hosts","t1","yes"],["a","x","hosts","t2","yes"]],
    ["value",["a","x","read","t1","allow"],["a","x","read","t1","deny"]]
  ];
  const ablations=pairs.map(([field,a,b])=>{
    const keys=["subject","target","relation","scope","value"],idx=keys.indexOf(field);
    const project=x=>JSON.stringify(x.filter((_,i)=>i!==idx));
    return {field,originalDistinct:JSON.stringify(a)!==JSON.stringify(b),collapsed:project(a)===project(b),worldA:a,worldB:b,question:a.slice(0,4),answerA:a[4],answerB:field==="value"?b[4]:"unknown"};
  });
  const metric={observations:F.length,rsaRecordFields:6,acmeComponents:Object.values(acme.systems).reduce((s,x)=>s+Object.keys(x.components).length,0),acmeConnectors:Object.values(acme.systems).reduce((s,x)=>s+Object.keys(x.connectors).length,0),acmeAttachments:Object.values(acme.systems).reduce((s,x)=>s+x.attachments.length,0),rsaCompactBytes:JSON.stringify(rsa).length,acmeCompactBytes:JSON.stringify(acme).length};
  return {rsa,acme,ra,aa,results,ablations,metric,summary:{assertions:results.length,rsaPassed:results.filter(x=>x.rsa===x.expected).length,acmePassed:results.filter(x=>x.acme===x.expected).length,agreement:results.filter(x=>x.rsa===x.acme).length,ablationWitnesses:ablations.filter(x=>x.originalDistinct&&x.collapsed&&x.answerA!==x.answerB).length}};
}
const out=experiment();
console.log(JSON.stringify({summary:out.summary,metric:out.metric,results:out.results,ablations:out.ablations},null,2));
if(out.summary.rsaPassed!==out.summary.assertions||out.summary.acmePassed!==out.summary.assertions||out.summary.ablationWitnesses!==5)process.exitCode=1;
