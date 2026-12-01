const assert=require('node:assert/strict');const I=require('./industry-insight.js');const S=require('./insight.js');const W=require('./wine-market.js');const R23=require('./rules.js');
const base={stage:8,port:'ANPING',day:10,cash:300,ledger:[]};
const no=(s,a)=>{const before=JSON.stringify(s);const r=I.act(s,a);assert.equal(r.ok,false);assert.equal(JSON.stringify(s),before);};
no(base,'reflect');no(base,'insight');
let s=I.act(base,'problem').state;assert.equal(I.get(s).alcohol.problemDay,10);no(s,'insight');
// A prior overseas visit is only evidence. It does not open the alcohol problem or grant insight.
let prior={...base,port:'MACAU'};prior=S.act(prior,'visit').state;prior.port='ANPING';no(prior,'insight');
let afterProblem=I.act(prior,'problem').state;assert.equal(I.evidenceDay(afterProblem),370);let reflected=I.act(afterProblem,'reflect');assert.equal(reflected.ok,true);s=I.act(reflected.state,'insight').state;s=I.act(s,'trial').state;assert(s.wineMarket);assert.equal(s.cash,170);
// Separate route when no previous evidence.
let t=I.act(base,'problem').state;t.port='MACAU';t=I.act(t,'visit').state;t.port='ANPING';t=I.act(t,'reflect').state;t=I.act(t,'insight').state;t=I.act(t,'trial').state;
let r=W.act(t,'brew');assert(r.ok,r.error);t=r.state;assert.equal(W.stock(t),4);assert.equal(W.aged(t),0);
r=W.act(t,'sell');assert.equal(r.ok,false);r=W.act(t,'age');assert(r.ok,r.error);t=r.state;assert.equal(W.aged(t),4);
r=W.act(t,'price',{price:14});assert(r.ok,r.error);t=r.state;r=W.act(t,'promote');assert(r.ok,r.error);t=r.state;r=W.act(t,'sell');assert(r.ok,r.error);t=r.state;assert(t.cash>0);assert(W.valid(t));
// Salt insight alone never unlocks wine business.
let saltBase={...base,jiangnan:{trip:{origin:'MACAU'},delivered:true}};let salt=S.act(saltBase,'problem');assert(salt.ok);assert.equal(salt.state.wineMarket,undefined);assert.equal(I.get(salt.state).alcohol.problemDay,null);assert.equal(I.reason(salt.state,'reflect'),'必须先发现酒坊经营问题');
let persisted=R23.fresh();persisted.stage=8;persisted.cash=300;persisted.industryInsight=I.blank();persisted.wineMarket=W.fresh();assert(R23.validate(JSON.parse(JSON.stringify(persisted))),'R48 state must survive the base save validator');
console.log('PASS R48 alcohol problem gates, reusable overseas evidence, independent reflection, trial and wine lot aging/sale.');