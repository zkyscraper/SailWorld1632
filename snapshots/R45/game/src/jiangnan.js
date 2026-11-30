/* R45: passenger excursion, no player ship teleport; abstract transit, no real 3D Yangzhou city yet. */
(function(root,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;else root.Jiangnan=a})(globalThis,()=>{
 const fares={ANPING:32,YUEGANG:28,MACAU:44};const duration={ANPING:12,YUEGANG:11,MACAU:16};
 const people={artist:'沈秋琴',merchant:'程伯仁',boatman:'周阿舟'}; // fictional adult characters
 const blank=()=>({version:1,trip:null,visits:0,heard:false,tea:false,contract:false,delivered:false,relations:{artist:0,merchant:0,boatman:0}});
 const get=s=>s.jiangnan||blank();
 function valid(s){let j=get(s);return j.version===1&&Number.isInteger(j.visits)&&j.visits>=0&&[j.heard,j.tea,j.contract,j.delivered].every(x=>typeof x==='boolean')&&(!j.delivered||j.contract)&&Object.keys(people).every(k=>Number.isInteger(j.relations?.[k])&&j.relations[k]>=0&&j.relations[k]<=3)&&(!j.trip||(j.trip.origin===s.port&&Object.hasOwn(fares,j.trip.origin)&&Number.isInteger(j.trip.departDay)&&j.trip.departDay>=1));}
 function canStart(s){return !s.naval&&!s.seaEvent&&s.stage===8&&!s.entrusted&&!s.freight&&Object.hasOwn(fares,s.port)&&!get(s).trip&&s.cash>=fares[s.port];}
 function act(original,type){let fail=error=>({ok:false,error,state:original});if(!valid(original))return fail('江南存档不合法');let s=JSON.parse(JSON.stringify(original)),j=s.jiangnan=get(s);const log=(text,amount=0)=>s.ledger.push({day:s.day,text,amount});
 if(type==='travel'){if(!canStart(s))return fail('须完成序章、停泊、无受托货并备足往返费用');let o=s.port;s.cash-=fares[o];j.trip={origin:o,departDay:s.day};s.day+=duration[o];j.visits++;log('扬州客船联运（含返程）',-fares[o]);}
 else {if(!j.trip)return fail('尚未抵达扬州');switch(type){
 case 'return':s.day+=duration[j.trip.origin];j.trip=null;log('客船返抵原停泊港');break;
 case 'listen':if(j.heard)return fail('已听过本场曲目');if(s.cash<5)return fail('银值不足');s.cash-=5;j.heard=true;j.relations.artist++;s.day++;log('广陵曲馆听曲',-5);break;
 case 'tea':if(!j.heard||j.tea)return fail('须先听曲，且仅一次邀茶');if(s.cash<3)return fail('银值不足');s.cash-=3;j.tea=true;j.relations.artist++;log('与沈秋琴谈曲',-3);break;
 case 'contract':if(j.contract||!j.tea)return fail('先获得曲馆引荐');j.contract=true;j.relations.merchant++;log('接受盐商书信转交（原创）');break;
 case 'deliver':if(!j.contract||j.delivered)return fail('暂无未交付书信');j.delivered=true;j.relations.boatman++;j.relations.merchant++;s.cash+=12;log('转交书信酬金',12);break;
 default:return fail('未知行动');}}
 return valid(s)?{ok:true,state:s}:fail('状态校验失败');}
 const scenes={theater:{title:'广陵曲馆',asset:'ART-CN-YANGZHOU-THEATER-01.png',desc:'暮色初起，沈秋琴正在整理曲谱。听完一折，再谈江南商旅。'},salt:{title:'金玉堂 · 盐商议事厅',asset:'ART-CN-YANGZHOU-SALT-HALL-01.png',desc:'程伯仁在核对账簿。初次见面须有熟人引荐。'},boat:{title:'明月舫',asset:'ART-CN-YANGZHOU-BOAT-PREVIEW-01.png',desc:'周阿舟在舱边等候书信。画舫全幅原画待补，目前为局部概念预览。'}};
 return{fares,duration,get,valid,canStart,act,people,scenes};});