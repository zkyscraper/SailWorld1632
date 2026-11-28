/* Campaign adapter: durable encounter, exactly-once settlement. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./battle.js'):root.Naval);if(typeof module==='object'&&module.exports)module.exports=api;else root.NavalCampaign=api})(globalThis,N=>{
 const copy=s=>JSON.parse(JSON.stringify(s));
 function begin(s){if(s.stage!==8||s.port!==null||s.naval||s.encounterDone)return null;let n=copy(s);n.naval=N.start({practice:false,hull:s.hull,crew:s.crew.length,shipId:s.shipId,day:s.day});return n;}
 function change(s,b){if(!s.naval||!N.valid(b)||b.practice||b.day!==s.naval.day)return null;let n=copy(s);n.naval=copy(b);return n;}
 function resolve(s){let b=s.naval,r=N.settlement(b);if(!r||r.practice)return null;let n=copy(s),fee=Math.min(n.cash,r.fee);n.hull=r.hull;n.cash+=r.reward-fee;n.naval=null;n.encounterDone=true;n.navalFame=(n.navalFame||0)+r.fame;n.ledger.push({day:n.day,text:'海战'+({victory:'胜利',defeat:'战败救援',retreat:'撤离'}[r.status]),amount:r.reward-fee});return n;}
 function avoid(s){if(!s.naval||s.naval.turn!==1||s.naval.log.length!==1)return null;const r=N.act(s.naval,'retreat');return r.ok?resolve(change(s,r.state)):null;}
 return {begin,change,resolve,avoid};
});
