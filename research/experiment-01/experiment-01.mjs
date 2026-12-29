// Phase 0 synthetic observation experiment. Run: node experiment-01.mjs
function runExperiment() {
  // Synthetic observations only; not a runtime, parser or normative RSA spec.
  // Rows: predicate, subject, object, scope, result. Exact-scope open-world lookup.
  const facts = {
    "SC-01":[["hosts","browser","ext","t1","yes"],["read","ext","site","t1","deny"]],
    "SC-02":[["hosts","paper","A","t1","yes"],["hosts","paper","B","t1","yes"],["depends","B","A","t1","yes"],["contains","A","B","t1","no"]],
    "SC-03":[["hosts","host","client","t1","yes"],["session","client","remote","t1","yes"],["exposes","remote","tool","t1","yes"]],
    "SC-04":[["contains","C1","X","t0","yes"],["contains","C2","X","t0","yes"],["contains","C1","X","t1","no"],["contains","C2","X","t1","yes"]],
    "SC-05":[["instanceOf","I1","D","t1","yes"],["instanceOf","I2","D","t1","yes"],["sameInstance","I1","I2","t1","no"]],
    "SC-06":[["contains","K","X","t1","yes"],["exposes","X","p","t1","yes"],["exposes","X","q","t1","yes"],["exposes","K","p","t1","yes"],["exposes","K","q","t1","no"]],
    "SC-07":[["interface","service","api","t1","yes"]],
    "SC-08":[["hosts","paper","A","t1","yes"],["hosts","paper","B","t1","yes"],["depends","A","B","t1","yes"],["depends","B","A","t1","yes"],["load","paper","cycle","t1","reject"]],
    "SC-09":[["compatible","import","export","t1","no"],["compose","proposal","result","t1","reject"]],
    "SC-10":[["hosts","browser","ext","t1","yes"]]
  };
  function query(rows,p,s,o,t) {
    const values = new Set(rows.filter(x=>x[0]===p&&x[1]===s&&x[2]===o&&x[3]===t).map(x=>x[4]));
    return values.size===1 ? [...values][0] : "unknown";
  }
  function knownCycle(rows,p,t) {
    const edges = new Map();
    for (const [pred,s,o,time] of rows) {
      if(pred===p && time===t && query(rows,p,s,o,t)==="yes") {
        if(!edges.has(s)) edges.set(s,new Set());
        edges.get(s).add(o);
      }
    }
    const active=new Set(), done=new Set();
    function visit(v) {
      if(active.has(v)) return true;
      if(done.has(v)) return false;
      active.add(v);
      for(const w of edges.get(v)||[]) if(visit(w)) return true;
      active.delete(v);done.add(v);return false;
    }
    return [...edges.keys()].some(visit);
  }
  const results=[];
  function check(id,label,actual,expected) {
    results.push({id,label,actual,expected,pass:actual===expected});
  }
  function q(id,p,s,o,t,expected) {
    check(id,[p,s,o,t].join(" "),query(facts[id],p,s,o,t),expected);
  }
  q("SC-01","hosts","browser","ext","t1","yes");
  q("SC-01","read","ext","site","t1","deny");
  q("SC-02","depends","B","A","t1","yes");
  q("SC-02","contains","A","B","t1","no");
  q("SC-02","hosts","paper","B","t1","yes");
  q("SC-03","session","client","remote","t1","yes");
  q("SC-03","stop","host","remote","t1","unknown");
  q("SC-03","invoke","client","tool","t1","unknown");
  q("SC-04","contains","C2","X","t1","yes");
  q("SC-04","contains","C1","X","t1","no");
  q("SC-04","destroy","C1","X","t1","unknown");
  check("SC-04","no observed containment cycle",knownCycle(facts["SC-04"],"contains","t1"),false);
  q("SC-05","instanceOf","I1","D","t1","yes");
  q("SC-05","instanceOf","I2","D","t1","yes");
  q("SC-05","sameInstance","I1","I2","t1","no");
  q("SC-06","exposes","K","p","t1","yes");
  q("SC-06","exposes","K","q","t1","no");
  q("SC-06","exposes","X","q","t1","yes");
  q("SC-07","interface","service","api","t1","yes");
  q("SC-07","stop","observer","service","t1","unknown");
  check("SC-08","observed dependency cycle",knownCycle(facts["SC-08"],"depends","t1"),true);
  check("SC-08","no observed containment cycle (not proof of complete graph)",knownCycle(facts["SC-08"],"contains","t1"),false);
  q("SC-08","load","paper","cycle","t1","reject");
  q("SC-09","compatible","import","export","t1","no");
  q("SC-09","compose","proposal","result","t1","reject");
  q("SC-10","read","ext","site","t1","unknown");
  check("NEG-01","missing denial is unknown",query(facts["SC-01"].slice(0,1),"read","ext","site","t1"),"unknown");
  check("NEG-02","conflicting decisions are unknown",query([...facts["SC-01"],["read","ext","site","t1","allow"]],"read","ext","site","t1"),"unknown");
  check("NEG-03","different observation scope is unknown",query(facts["SC-01"],"read","ext","site","t2"),"unknown");
  check("NEG-04","explicit cycle detected",knownCycle([...facts["SC-04"],["contains","X","C2","t1","yes"]],"contains","t1"),true);
  check("NEG-05","session does not grant invocation",query(facts["SC-03"],"invoke","client","tool","t1"),"unknown");
  check("NEG-06","internal export not inferred at boundary",query(facts["SC-06"].filter(x=>!(x[0]==="exposes"&&x[1]==="K"&&x[2]==="q")),"exposes","K","q","t1"),"unknown");
  return {cases:Object.keys(facts).length, assertions:results.length, passed:results.filter(x=>x.pass).length, results};
}
const report=runExperiment();
console.log(JSON.stringify(report,null,2));
if(report.passed!==report.assertions) process.exitCode=1;
