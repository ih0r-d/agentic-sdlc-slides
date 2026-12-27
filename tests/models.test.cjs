const {test}=require('node:test'); const assert=require('node:assert/strict');const m=require('../models.js');
test('happy path, terminal idempotence',()=>{let s=m.fsmInitial();for(let i=0;i<6;i++)s=m.fsmTransition(s,'advance');assert.equal(s.state,'RELEASE');assert.equal(s.candidate,1);assert.deepEqual(m.fsmTransition(s,'advance'),s)});
test('bounded failures create new candidate and block',()=>{let s=m.fsmInitial();for(let i=0;i<4;i++)s=m.fsmTransition(s,'advance');for(let i=0;i<2;i++){s=m.fsmTransition(s,'fail');assert.equal(s.state,'EXECUTE');s=m.fsmTransition(s,'advance')}s=m.fsmTransition(s,'fail');assert.equal(s.state,'BLOCKED');assert.equal(s.retries,2);assert.equal(s.candidate,3)});
test('interruption freezes transitions',()=>{let s=m.fsmTransition(m.fsmInitial(),'interrupt');assert.equal(m.fsmTransition(s,'advance').state,'INTAKE');s=m.fsmTransition(s,'recover');assert.equal(m.fsmTransition(s,'advance').state,'SPECIFY')});
test('deny by default',()=>{assert.equal(m.authorize('edit_import'),true);assert.equal(m.authorize('prod_write'),false);assert.equal(m.authorize('unknown'),false)});
test('queue arithmetic and admission controls',()=>{assert.deepEqual(m.throughput(3,1,0,false),{generated:12,automated:0,accepted:8,backlog:4});assert.equal(m.throughput(3,1,0,true).backlog,0);assert.equal(m.throughput(3,1,50,false).accepted,12);assert.equal(m.throughput(20,1,100,true).generated,80)});
test('retry math',()=>{const v=m.retryStats(.5,3,10);assert.equal(v.success,.875);assert.equal(v.attempts,1.75);assert.equal(v.costPerAccepted,20);assert.equal(m.retryStats(1,6,3).attempts,1)});
test('invalid model inputs',()=>{assert.throws(()=>m.retryStats(0,1,1),RangeError);assert.throws(()=>m.throughput(1,1,101,false),RangeError)});

test('forward navigation reveals every stage before advancing',()=>{
  const counts=[0,3,0];
  let pos={slide:0,step:0};
  const expected=[{slide:1,step:1},{slide:1,step:2},{slide:1,step:3},{slide:2,step:0}];
  for(const next of expected){pos=m.movePresentation(pos,counts,1);assert.deepEqual(pos,next)}
  assert.deepEqual(m.movePresentation(pos,counts,1),pos);
});
test('back navigation reverses reveal and lands on previous slide fully revealed',()=>{
  const counts=[0,4,2];
  let pos={slide:2,step:1};
  for(const step of [4,3,2,1]){pos=m.movePresentation(pos,counts,-1);assert.deepEqual(pos,{slide:1,step})}
  pos=m.movePresentation(pos,counts,-1);
  assert.deepEqual(pos,{slide:0,step:0});
  assert.deepEqual(m.movePresentation(pos,counts,-1),pos);
});
test('navigation rejects out-of-range steps or empty deck',()=>{
  assert.throws(()=>m.movePresentation({slide:0,step:0},[2],1),RangeError);
  assert.throws(()=>m.movePresentation({slide:0,step:0},[],1),RangeError);
});
