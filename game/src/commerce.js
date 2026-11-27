/* R27: engine-independent ship exchange and repeatable freight contracts. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Commerce=api})(globalThis,()=>{
'use strict';
const ships=[{id:'FUCHUAN',name:'旧式福船',capacity:24,speed:5.8,price:180},{id:'HAICHUAN',name:'轻型海船',capacity:30,speed:6.8,price:310},{id:'FUCHUAN_L',name:'大型福船',capacity:48,speed:4.9,price:520}];
const ship=s=>ships.find(x=>x.id===(s.shipId??'FUCHUAN'));
const count=s=>s.freightCount??0;
const routes={ANPING:{to:'MACAU',cargo:4,fee:54},MACAU:{to:'ANPING',cargo:5,fee:62}};
function valid(s){const c=s.freight;if(!ship(s)||!Number.isSafeInteger(count(s))||count(s)<0)return false;if(c==null)return true;const r=routes[c.from];return s.stage===8&&s.permit&&r&&c.to===r.to&&c.cargo===r.cargo&&c.fee===r.fee&&c.id==='FREIGHT-'+(count(s)+1)&&s.entrusted===c.cargo;}
function quote(s,id){const target=ships.find(x=>x.id===id),current=ship(s);if(!target||!current||target.id===current.id)return null;const resale=Math.floor((current.price+75*s.upgrade)*s.hull/100*.65);return {target,resale,net:target.price-resale};}
function mutate(s,type,a,used,log){const fail=error=>({error});if(!s.port)return fail('必须先靠港');if(s.stage!==8)return fail('完成序章后解锁');switch(type){
case 'exchange':{if(!['ANPING','MACAU'].includes(s.port))return fail('此港无船舶交易');if(s.entrusted||s.freight)return fail('受托货尚未交付，不可换船');const q=quote(s,a.id);if(!q)return fail('请选择其他船型');if(used(s)>q.target.capacity)return fail('新船货舱不足');if(s.cash<q.net)return fail('换船资金不足');s.cash-=q.net;s.shipId=q.target.id;s.upgrade=0;s.hull=100;log('旧船折价换购 '+q.target.name,-q.net);return {};}
case 'freight_accept':{const r=routes[s.port];if(!r||!s.permit||s.freight||s.entrusted)return fail('当前无法承接委托');if(used(s)+r.cargo>ship(s).capacity+12*s.upgrade)return fail('货舱不足');s.freight={id:'FREIGHT-'+(count(s)+1),from:s.port,...r};s.entrusted=r.cargo;log('承接商号受托货 '+r.cargo+' 箱');return {};}
case 'freight_deliver':{const c=s.freight;if(!c||s.port!==c.to||s.entrusted!==c.cargo)return fail('请前往委托目的港完整交货');s.entrusted=0;s.cash+=c.fee;s.freightCount=count(s)+1;s.freight=null;log('商号委托报酬 '+c.id,c.fee);return {};}
default:return fail('未知商业动作');}}
return {ships,ship,quote,count,routes,valid,mutate};});
