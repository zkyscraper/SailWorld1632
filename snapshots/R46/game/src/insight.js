/* R46 WD-FIN-001: problem-first knowledge; historical inspiration, fictional trial. */
(function(root,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else root.Insight=a})(globalThis,()=>{
 const blank=()=>({version:1,problemDay:null,visitDay:null,reflectionDay:null,insightDay:null,permitDay:null,trialDay:null});
 const get=s=>s.insight||blank();
 const inYangzhou=s=>!!s.jiangnan?.trip;
 const atPort=s=>s.stage===8&&!!s.port&&!s.naval&&!s.seaEvent&&!s.entrusted&&!s.freight&&!inYangzhou(s);
 function valid(s){const d=get(s),keys=Object.keys(blank()).filter(k=>k!=='version');return d.version===1&&keys.every(k=>d[k]===null||Number.isInteger(d[k])&&d[k]>=1&&d[k]<=s.day)&&(!d.reflectionDay||(d.problemDay&&d.visitDay&&d.reflectionDay>=Math.max(d.problemDay,d.visitDay)))&&(!d.insightDay||(d.reflectionDay&&d.insightDay>=d.reflectionDay))&&(!d.permitDay||(d.insightDay&&d.permitDay>=d.insightDay))&&(!d.trialDay||(d.permitDay&&d.trialDay>=d.permitDay));}
 const info={problem:['研究盐引账簿','程伯仁：手里有引，仓里却不一定有盐。先弄清积引与兑付。'],visit:['赴阿姆斯特丹考察 · 90银值 / 360日','抽象往返考察：了解VOC股份交易、汇兑银行及集中交易。自船和货物留原港，不是实际3D航线。'],reflect:['复盘见闻 · 1日','把两淮盐引问题与海外交易见闻联系起来。'],悟道:['领悟：天下之信','盐引不是股票。公开记录权利、成交与兑付情况，不能凭空增加盐产量。'],permit:['申请架空试点 · 20银值','由程伯仁引荐，取得小范围商人试点同意；并非真实历史事件或官府正式盐引发行权。'],trial:['试办公议所 · 60银值 / 7日','投入资本开展有限试点，不能自行发行盐引；本轮仅验证开办门槛。']};
 function reason(s,a){if(!valid(s))return '悟道存档不合法';let d=get(s);if(s.stage!==8||s.naval||s.seaEvent)return '须完成序章且无战斗事件';if(a==='problem'){if(d.problemDay)return '已经研究';if(!inYangzhou(s)||!s.jiangnan.delivered)return '先完成扬州书信委托，再到金玉堂研究账簿';}
 else if(a==='visit'){if(d.visitDay)return '已有考察见闻';if(!atPort(s)||s.port!=='MACAU')return '需在澳门停泊且无受托货、委托或游历';if(s.cash<90)return '需90银值';if(s.day+360>11322)return '超出游戏年代';}
 else if(a==='reflect'){if(d.reflectionDay)return '已复盘';if(!d.problemDay||!d.visitDay)return '必须先发现问题并取得见闻';if(!inYangzhou(s)&&!atPort(s))return '请先停泊';}
 else if(a==='悟道'){if(d.insightDay)return '已经领悟';if(!d.reflectionDay)return '尚未复盘';if(!inYangzhou(s)&&!atPort(s))return '请先停泊';}
 else if(a==='permit'){if(d.permitDay)return '已获试点同意';if(!d.insightDay||!inYangzhou(s)||!s.jiangnan.delivered)return '领悟后重返扬州并完成引荐';if(s.cash<20)return '需20银值';}
 else if(a==='trial'){if(d.trialDay)return '已试办';if(!d.permitDay||!inYangzhou(s))return '须在扬州且已获试点同意';if(s.cash<60)return '需60银值';}
 else return '未知行动';return '';}
 function act(s,a){let err=reason(s,a);if(err)return {ok:false,error:err,state:s};let n=JSON.parse(JSON.stringify(s)),d=n.insight=get(n);const cost={visit:90,permit:20,trial:60}[a]||0,days={visit:360,reflect:1,trial:7}[a]||0;n.cash-=cost;n.day+=days;const k={problem:'problemDay',visit:'visitDay',reflect:'reflectionDay',悟道:'insightDay',permit:'permitDay',trial:'trialDay'}[a];d[k]=n.day;n.ledger.push({day:n.day,text:info[a][0],amount:-cost});return valid(n)?{ok:true,state:n}:{ok:false,error:'状态错误',state:s};}
 return {get,valid,reason,act,info};});