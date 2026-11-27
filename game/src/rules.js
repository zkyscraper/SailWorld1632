/* R23: engine-independent rules, no network or DOM dependency. Design test values. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./commerce.js'):root.Commerce);if(typeof module==='object'&&module.exports)module.exports=api;else root.R23=api})(globalThis,(Commerce)=>{
const ports=[{id:'ANPING',name:'安平',prices:[12,19,8,13],stock:[24,18,40,18]},{id:'MACAU',name:'澳门',prices:[24,31,12,9],stock:[12,18,32,30]},{id:'YUEGANG',name:'月港',prices:[15,13,7,15],stock:[18,30,30,12]},{id:'HAIMEN',name:'海门锚地（虚构）',prices:[18,25,11,12],stock:[12,12,25,20]}];
const goods=['瓷器','丝绸','茶叶','木材'];const candidates=[{id:'CN15',name:'林伯潮',role:'舵工',fee:0,wage:5,skill:3},{id:'CN19',name:'梁小川',role:'货栈伙计',fee:12,wage:3,skill:2},{id:'R23-CAND-01',name:'许阿福',role:'船匠（待审原创）',fee:20,wage:4,skill:2}];
const fresh=()=>({schema:1,shipId:"FUCHUAN",freight:null,freightCount:0,cash:260,own:[0,0,0,0],entrusted:0,stock:Object.fromEntries(ports.map(p=>[p.id,[...p.stock]])),permit:false,stage:0,crew:['CN15'],day:1,food:30,hull:100,upgrade:0,debt:90,ledger:[],lastArrival:null,port:'ANPING',x:null,z:null,angle:0});
const cap=s=>(Commerce.ship(s)?.capacity??0)+12*s.upgrade,used=s=>s.own.reduce((a,b)=>a+b,0)+s.entrusted,wages=s=>candidates.filter(c=>s.crew.includes(c.id)).reduce((a,c)=>a+c.wage,0),getPort=id=>ports.find(p=>p.id===id),isInt=n=>Number.isInteger(n)&&n>=0;
function validate(s){return s&&s.schema===1&&Commerce.valid(s)&&isInt(s.cash)&&Array.isArray(s.own)&&s.own.length===4&&s.own.every(isInt)&&isInt(s.entrusted)&&isInt(s.upgrade)&&s.upgrade<=2&&used(s)<=cap(s)&&Array.isArray(s.crew)&&new Set(s.crew).size===s.crew.length&&s.crew.every(id=>candidates.some(c=>c.id===id))&&isInt(s.stage)&&s.stage<=8&&isInt(s.day)&&isInt(s.food)&&s.food<=60&&isInt(s.hull)&&s.hull<=100&&isInt(s.debt)&&typeof s.permit==='boolean'&&ports.every(p=>Array.isArray(s.stock?.[p.id])&&s.stock[p.id].length===4&&s.stock[p.id].every(n=>isInt(n)&&n<=48))&&Array.isArray(s.ledger);}
function act(original,type,a={}){if(!validate(original))return{ok:false,error:'存档结构不合法',state:original};let s=JSON.parse(JSON.stringify(original)),p=getPort(a.port||s.port),n=a.n??1,i=a.i??0;const fail=error=>({ok:false,error,state:original});const log=(text,amount=0)=>s.ledger.push({day:s.day,text,amount});const needPort=()=>p&&s.port===p.id;switch(type){
case 'intro': if(s.stage!==0||s.port!=='ANPING')return fail('当前不在序章');s.stage=1;break;
case 'debt': if(s.stage!==1||s.port!=='ANPING')return fail('先与林伯潮交谈');s.stage=2;log('确认沈月娘经手的商号旧债 90 银值');break;
case 'permit': if(s.stage!==2||s.port!=='ANPING')return fail('先核对货主与债务');if(s.cash<8)return fail('申请费用不足');s.cash-=8;s.permit=true;s.stage=3;log('申报费用',-8);break;
case 'contract': if(s.stage!==3||s.port!=='ANPING'||!s.permit)return fail('先取得本航次许可');s.stage=4;log('接受郑氏商业委托');break;
case 'load': if(s.stage!==4||s.port!=='ANPING'||!s.permit)return fail('尚不能领取受托货物');if(cap(s)-used(s)<6)return fail('货舱不足');s.entrusted=6;s.stage=5;log('受托瓷器6箱（非自有货）');break;
case 'depart':if(!s.port)return fail('已在海上');if(s.stage<5&&s.port==='ANPING')return fail('先完成船引及装货教学');if(s.food<2)return fail('补给不足');if(s.cash<wages(s))return fail('预付船员工资不足');s.cash-=wages(s);log('本航次预付工资',-wages(s));s.food-=2;s.port=null;s.day++;if(s.stage===5)s.stage=6;break;
case 'arrive':if(!p||s.port!==null)return fail('不在航次中');s.port=p.id;s.lastArrival=p.id;break;
case 'deliver':if(s.port!=='MACAU'||s.stage!==6||s.entrusted!==6)return fail('交货条件未满足');s.entrusted=0;s.cash+=72;s.stage=7;log('受托货物交付报酬',72);break;
case 'letter':if(s.port!=='MACAU'||s.stage!==7)return fail('先交付货物');s.stage=8;log('获得父亲旧账线索 LINK-01（候选）');break;
case 'buy':if(!needPort()||!isInt(i)||i>=4||!isInt(n)||n<1||s.stock[p.id][i]<n||used(s)+n>cap(s)||s.cash<p.prices[i]*n)return fail('资金、港口库存或货舱不足');s.cash-=p.prices[i]*n;s.own[i]+=n;s.stock[p.id][i]-=n;log('购买'+goods[i],-p.prices[i]*n);break;
case 'sell':if(!needPort()||!isInt(i)||i>=4||!isInt(n)||n<1||s.own[i]<n)return fail('自有货不足；受托货不可出售');let value=Math.floor(p.prices[i]*.85)*n;s.cash+=value;s.own[i]-=n;if(s.stock[p.id][i]+n>48)return fail('港口仓库已满');s.stock[p.id][i]+=n;log('出售'+goods[i],value);break;
case 'hire':if(a.id==='CN19'&&(s.port!=='MACAU'||s.stage<7))return fail('梁小川在澳门交货后可招募');if(!needPort()||s.crew.length>=4)return fail('必须靠港，且船员名额充足');let c=candidates.find(c=>c.id===a.id);if(!c||s.crew.includes(c.id)||s.cash<c.fee)return fail('不能重复雇佣或资金不足');s.cash-=c.fee;s.crew.push(c.id);log('雇佣'+c.name,-c.fee);break;
case 'food':if(!needPort()||s.cash<12||s.food>=60)return fail('无法补给');s.cash-=12;s.food=Math.min(60,s.food+20);log('补给',-12);break;
case 'repair':if(!needPort()||s.cash<20||s.hull>=100)return fail('无需或无法修理');s.cash-=20;s.hull=100;log('修理',-20);break;
case 'upgrade':if(!needPort()||s.cash<150||s.upgrade>=2)return fail('改装条件不足');s.cash-=150;s.upgrade++;log('改装',-150);break;
case 'repay':if(!needPort()||s.port!=='ANPING'||s.debt===0||s.cash<Math.min(30,s.debt))return fail('不能还款');let m=Math.min(30,s.debt);s.cash-=m;s.debt-=m;log('归还旧债',-m);break;
case 'exchange':case 'freight_accept':case 'freight_deliver':{let result=Commerce.mutate(s,type,a,used,log);if(result.error)return fail(result.error);break;}
default:return fail('未知动作');}if(!validate(s))return fail('状态不变量失败');return{ok:true,state:s};}
return{ports,goods,candidates,fresh,cap,used,wages,validate,act};});
