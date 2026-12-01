/* R48: small-batch wine business simulation. Fictional values; no real-world market advice. */
(function(root,f){const api=f();if(typeof module==='object'&&module.exports)module.exports=api;else root.WineMarket=api})(globalThis,()=>{
 const fresh=()=>({version:1,brand:'安平春酿',publicPrice:12,supplyLimit:4,reputation:0,marketHeat:0,bubbleRisk:0,lastBrewDay:null,lots:[],sold:0});
 const get=s=>s.wineMarket||fresh();const stock=s=>get(s).lots.reduce((n,l)=>n+l.qty,0);const aged=s=>get(s).lots.reduce((n,l)=>n+(l.ageDays>=30?l.qty:0),0);
 function valid(s){const w=get(s);return w.version===1&&Number.isInteger(w.publicPrice)&&w.publicPrice>=6&&w.publicPrice<=20&&w.supplyLimit===4&&Number.isInteger(w.reputation)&&w.reputation>=0&&w.reputation<=10&&Number.isInteger(w.marketHeat)&&w.marketHeat>=0&&w.marketHeat<=5&&Number.isInteger(w.bubbleRisk)&&w.bubbleRisk>=0&&w.bubbleRisk<=5&&Array.isArray(w.lots)&&w.lots.every(l=>typeof l.id==='string'&&Number.isInteger(l.qty)&&l.qty>0&&Number.isInteger(l.ageDays)&&l.ageDays>=0&&Number.isInteger(l.quality)&&l.quality>=1&&l.quality<=3);}
 function reason(s,a,arg={}){if(!s||!s.wineMarket||!s.industryInsight?.alcohol?.trialDay)return '先完成酒业悟道与试办';if(!valid(s))return '酒业账簿存档不合法';if(!s.port)return '须在港口停泊';const w=get(s);if(a==='brew'){if(s.port!=='ANPING')return '须在安平酒坊试酿';if(s.cash<20)return '需20银值';if(w.lastBrewDay!==null&&s.day-w.lastBrewDay<30)return '距上次试酿须满30日';if(stock(s)+w.supplyLimit>16)return '仓储空间不足';}
 else if(a==='age'){if(!w.lots.length)return '没有待陈放的酒';}
 else if(a==='price'){if(!Number.isInteger(arg.price)||arg.price<6||arg.price>20)return '公开售价须为6至20银值';}
 else if(a==='promote'){if(s.cash<5)return '宣传费用不足';if(w.marketHeat>=5)return '市场热度已到上限';}
 else if(a==='sell'){if(s.port!=='ANPING'&&s.port!=='MACAU')return '当前港口没有签约买家';if(aged(s)<1)return '至少有一批酒陈放满30日';}
 else return '未知酒业经营行动';return '';}
 function act(original,a,arg={}){const e=reason(original,a,arg);if(e)return{ok:false,error:e,state:original};const s=JSON.parse(JSON.stringify(original)),w=s.wineMarket;const log=(text,amount=0)=>s.ledger.push({day:s.day,text,amount});
 if(a==='brew'){s.cash-=20;s.day+=5;w.lots.push({id:`ASJ-${String(s.day).padStart(4,'0')}-${w.lots.length+1}`,qty:w.supplyLimit,ageDays:0,quality:1});w.lastBrewDay=s.day;log('安平春酿小批试酿',-20);}
 else if(a==='age'){s.day+=30;w.lots.forEach(l=>{l.ageDays+=30;l.quality=Math.min(3,1+Math.floor(l.ageDays/30));});log('酒坊陈放一月');}
 else if(a==='price'){w.publicPrice=arg.price;log(`调整安平春酿公开售价至${arg.price}银值`);}
 else if(a==='promote'){s.cash-=5;w.marketHeat=Math.min(5,w.marketHeat+1);if(w.marketHeat>=3)w.bubbleRisk=Math.min(5,w.bubbleRisk+1);log('酒坊公开宣传与商誉活动',-5);}
 else if(a==='sell'){const demand=Math.max(1,Math.min(4,2+Math.floor(w.reputation/3)+(w.marketHeat>=2?1:0)-(w.publicPrice>=17?2:0)));let left=Math.min(demand,4),qty=0;for(const l of w.lots){if(l.ageDays<30)continue;const n=Math.min(l.qty,left);l.qty-=n;left-=n;qty+=n;if(!left)break;}w.lots=w.lots.filter(l=>l.qty>0);if(!qty)return{ok:false,error:'本期没有买家接受该批次',state:original};const revenue=qty*w.publicPrice;s.cash+=revenue;w.sold+=qty;w.reputation=Math.min(10,w.reputation+(w.publicPrice<=16?1:0));w.marketHeat=Math.max(0,w.marketHeat-1);if(w.bubbleRisk>0&&w.marketHeat===0){w.reputation=Math.max(0,w.reputation-1);w.bubbleRisk=Math.max(0,w.bubbleRisk-1);log('市场热度回落，夸大宣传损害商誉');}log(`安平春酿交付${qty}坛`,revenue);}
 return valid(s)?{ok:true,state:s}:{ok:false,error:'酒业账簿不变量失败',state:original};}
 function view(s){const w=get(s);return{...w,stock:stock(s),aged:aged(s),quality:w.lots.length?Math.max(...w.lots.map(l=>l.quality)):0};}
 return{fresh,get,valid,stock,aged,reason,act,view};
});