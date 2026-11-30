/* R47: fictional, finite secondary-market trial. All amounts/periods are game assumptions. */
(function(root,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else root.SaltMarket=a})(globalThis,()=>{
 const TOTAL=60,TERM=30,MAX_DAY=11322;
 const conditions=[{supply:8,ask:8},{supply:4,ask:6},{supply:2,ask:4},{supply:10,ask:9},{supply:6,ask:7},{supply:12,ask:10}];
 const natural=x=>Number.isSafeInteger(x)&&x>=0;
 const blank=()=>({version:1,period:0,held:0,others:TOTAL,redeemed:0,bought:0,sold:0,paid:0,received:0,buys:0,sells:0,cleared:0});
 const get=s=>s.saltMarket||blank();
 const period=s=>Math.max(0,Math.floor((s.day-(s.insight?.trialDay||s.day))/TERM));
 const terms=p=>{let x=conditions[p%conditions.length];return {supply:x.supply,ask:x.ask,bid:x.ask-2,settlement:11,liquidity:5};};
 function valid(s){if(!s.saltMarket)return true;let m=s.saltMarket;if(!s.insight?.trialDay||m.version!==1)return false;const keys=Object.keys(blank()).filter(k=>k!=='version');if(!keys.every(k=>natural(m[k])))return false;let t=terms(m.period);return m.period<=period(s)&&m.held+m.others+m.redeemed===TOTAL&&m.bought===m.held+m.sold+m.redeemed&&m.buys<=t.liquidity&&m.sells<=t.liquidity&&m.cleared<=t.supply&&m.buys<=m.bought&&m.sells<=m.sold&&m.cleared<=m.redeemed;}
 function view(s){let m={...get(s)},p=period(s);if(m.period!==p){m.period=p;m.buys=m.sells=m.cleared=0;}let t=terms(p);return {...m,...t,available:Math.min(t.liquidity-m.buys,m.others),bidAvailable:t.liquidity-m.sells,redeemAvailable:Math.min(t.supply-m.cleared,m.held),nextDay:(s.insight?.trialDay||s.day)+(p+1)*TERM,net:m.received-m.paid};}
 const labels={buy:'买入一引',sell:'卖出一引',redeem:'兑付并代售食盐',wait:'等待下一期'};
 function reason(s,a){if(!valid(s))return '盐引存档不合法';if(s.stage!==8||!s.jiangnan?.trip||!s.insight?.trialDay||s.naval||s.seaEvent)return '需在扬州且公议所已经试办';let v=view(s);if(a==='buy'){if(!v.available)return '本期卖盘已用尽';if(s.cash<v.ask)return '银值不足';}else if(a==='sell'){if(!v.held)return '没有自有盐引';if(!v.bidAvailable)return '本期买盘已用尽';}else if(a==='redeem'){if(!v.redeemAvailable)return '没有自有盐引或本期兑付配额已用尽';}else if(a==='wait'){if(v.nextDay>MAX_DAY)return '超出游戏年代';}else return '未知行动';return '';}
 function act(s,a){let e=reason(s,a);if(e)return{ok:false,error:e,state:s};let n=JSON.parse(JSON.stringify(s)),v=view(n),m=n.saltMarket=Object.fromEntries(Object.keys(blank()).map(k=>[k,v[k]])),amount=0;
 if(a==='buy'){m.held++;m.others--;m.bought++;m.buys++;amount=-v.ask;m.paid+=v.ask;}
 if(a==='sell'){m.held--;m.others++;m.sold++;m.sells++;amount=v.bid;m.received+=amount;}
 if(a==='redeem'){m.held--;m.redeemed++;m.cleared++;amount=v.settlement;m.received+=amount;}
 if(a==='wait'){n.day=v.nextDay;m.period=period(n);m.buys=m.sells=m.cleared=0;}
 n.cash+=amount;n.ledger.push({day:n.day,text:'盐引试点：'+labels[a],amount});return valid(n)?{ok:true,state:n}:{ok:false,error:'状态校验失败',state:s};}
 return {get,valid,view,reason,act,labels};});