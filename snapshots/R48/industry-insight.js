/* R48 WD-ALC-001: industry-specific, problem-first insight. Overseas evidence is reusable only after the problem is opened. */
(function(root,f){const api=f(typeof module==='object'&&module.exports?require('./insight.js'):root.Insight);if(typeof module==='object'&&module.exports)module.exports=api;else root.IndustryInsight=api})(globalThis,(Insight)=>{
 const blank=()=>({version:1,alcohol:{problemDay:null,visitDay:null,reflectionDay:null,insightDay:null,trialDay:null}});
 const get=s=>s.industryInsight||blank();
 const dayOk=(v,s)=>v===null||Number.isInteger(v)&&v>=1&&v<=s.day;
 const evidenceDay=s=>{const d=get(s).alcohol;return [Insight.get(s).visitDay,d.visitDay].filter(Number.isInteger).sort((a,b)=>b-a)[0]??null};
 function valid(s){const a=get(s).alcohol;if(get(s).version!==1||!a)return false;const keys=['problemDay','visitDay','reflectionDay','insightDay','trialDay'];if(!keys.every(k=>dayOk(a[k],s)))return false;if(a.visitDay&&!a.problemDay)return false;if(a.reflectionDay&&(!a.problemDay||!evidenceDay(s)))return false;if(a.insightDay&&!a.reflectionDay)return false;if(a.trialDay&&!a.insightDay)return false;return true;}
 const info={problem:['酒坊的旧账','走访安平酒坊，查清原酒、陈酿、损耗、赊账和实际交付。只发现问题，不自动得到经营方案。'],visit:['海外酒商见闻','若此前已有海外见闻，可在问题开启后复盘；否则可从澳门另行考察。此为抽象见闻，不是实际航线。'],reflect:['复盘酒业问题','将酒坊的存货与现金困局，同海外酒商的批次、储藏、信誉和合同见闻对照。'],insight:['领悟：一坛有信','品牌来自稳定品质、批次记录、兑现承诺与长期信誉；限量必须受真实产能约束，不能靠虚报库存。'],trial:['试办安平春酿','投入小规模试酿与批次账簿，记录成本、陈放、公开售价和买家反馈。']};
 function reason(s,action){if(!s||s.stage!==8||s.naval||s.seaEvent)return '须完成序章且无战斗事件';if(!valid(s))return '酒业悟道存档不合法';const a=get(s).alcohol;
  if(action==='problem'){if(a.problemDay)return '已发现酒坊问题';if(s.port!=='ANPING')return '先回安平走访酒坊';}
  else if(action==='visit'){if(!a.problemDay)return '必须先发现酒坊经营问题';if(Insight.get(s).visitDay)return '已有海外见闻，问题开启后可直接复盘';if(a.visitDay)return '已取得酒商见闻';if(s.port!=='MACAU')return '须在澳门停泊并拜访海外商人';if(s.cash<75)return '需75银值';}
  else if(action==='reflect'){if(!a.problemDay)return '必须先发现酒坊经营问题';if(!evidenceDay(s))return '尚无可复盘的海外见闻';if(s.port!=='ANPING'&&s.port!=='MACAU')return '请回安平或澳门停泊';}
  else if(action==='insight'){if(!a.reflectionDay)return '必须先完成问题与见闻复盘';if(s.port!=='ANPING'&&s.port!=='MACAU')return '请回安平或澳门停泊';}
  else if(action==='trial'){if(!a.insightDay)return '尚未领悟';if(s.port!=='ANPING')return '须在安平试办';if(s.cash<40)return '需40银值';}
  else return '未知酒业行动';return '';}
 function act(original,action){const error=reason(original,action);if(error)return{ok:false,error,state:original};const s=JSON.parse(JSON.stringify(original));const rootState=s.industryInsight||(s.industryInsight=blank());const a=rootState.alcohol;const cost={visit:75,trial:40}[action]||0;const days={visit:180,reflect:1,trial:10}[action]||0;s.cash-=cost;s.day+=days;const key={problem:'problemDay',visit:'visitDay',reflect:'reflectionDay',insight:'insightDay',trial:'trialDay'}[action];a[key]=s.day;if(!Array.isArray(s.ledger))s.ledger=[];s.ledger.push({day:s.day,text:info[action][0],amount:-cost});if(action==='trial')s.wineMarket={version:1,brand:'安平春酿',publicPrice:12,supplyLimit:4,reputation:0,marketHeat:0,bubbleRisk:0,lastBrewDay:null,lots:[],sold:0};return valid(s)?{ok:true,state:s}:{ok:false,error:'酒业悟道状态校验失败',state:original};}
 return{blank,get,valid,evidenceDay,reason,act,info};
});