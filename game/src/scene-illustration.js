/* R25 - independent presentation layer. No economy or quest state writes. */
(function(root){
'use strict';
const scenes={MACAU:{id:'SC-CN-MACAU-ENTRY',asset:'art/ART-CN-PORT-MACAU-01.png',title:'澳门 · 南海商港',caption:'不同语言的商人、船员和货主在这里相遇。郑氏商号的货单将引向一笔更久远的旧账。'},ANPING:{id:'SC-CN-ANPING-ENTRY',asset:'art/ART-CN-PORT-ANPING-USER-01.png',title:'安平 · 福建',caption:'崇祯五年。潮水带来各地的商船，也带来一纸船引背后的生计。'}};
function sceneFor(port){return scenes[port]|| (port==='ANPING_TAVERN' ? globalThis.Venues?.scene('ANPING','crew') : null)||null;}
function show(port,doc=document){
 const s=sceneFor(port);if(!s)return false;
 if(doc.getElementById('scene-illustration'))return false;
 const previous=doc.activeElement,overlay=doc.createElement('div');overlay.id='scene-illustration';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',s.title+'氛围原画');
 overlay.style.cssText='position:fixed;inset:0;z-index:10000;display:grid;place-items:center;background:#07191deF;padding:clamp(12px,3vw,36px);font-family:Microsoft YaHei,sans-serif;color:#fff6e5';
 const panel=doc.createElement('section');panel.style.cssText='position:relative;width:min(1100px,100%);max-height:95vh;background:#152c30;border:1px solid #a89166;overflow:auto;border-radius:6px;box-shadow:0 16px 80px #0008';
 const img=doc.createElement('img');img.alt=s.title+'场景原画';img.style.cssText='width:100%;max-height:66vh;object-fit:contain;display:block;background:#0e2025';
 const body=doc.createElement('div');body.style.cssText='padding:16px 24px;display:flex;gap:16px;align-items:center;flex-wrap:wrap';
 const text=doc.createElement('div');text.style.cssText='flex:1;min-width:220px';const title=doc.createElement('h2');title.textContent=s.title;title.style.margin='0 0 7px';const desc=doc.createElement('div');desc.textContent=s.caption;desc.style.cssText='color:#d9cbb3;line-height:1.6';text.append(title,desc);
 const button=doc.createElement('button');button.type='button';button.textContent=port==='ANPING_TAVERN'?'进入酒馆':'进入港口';button.style.cssText='padding:12px 24px;background:#d4b481;color:#19282a;border:0;border-radius:4px;font-weight:bold;cursor:pointer';
 function close(){doc.removeEventListener('keydown',key,true);overlay.remove();if(previous?.isConnected)previous.focus();}
 function key(e){if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();close();}else if(e.key==='Tab'){e.preventDefault();button.focus();}else if(['w','a','s','d','e',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();}}
 button.onclick=close;img.onerror=()=>{img.remove();desc.textContent=s.caption+'（原画暂不可用，可直接进入港口。）';};
 body.append(text,button);panel.append(img,body);overlay.append(panel);doc.body.append(overlay);doc.addEventListener('keydown',key,true);button.focus();img.src=s.asset;return true;
}
const api={sceneFor,show};if(typeof module==='object'&&module.exports)module.exports=api;else root.SceneIllustration=api;
})(globalThis);
