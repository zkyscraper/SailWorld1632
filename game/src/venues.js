/* R26: venue presentation and local knowledge, no state mutation. */
(function(root){'use strict';
const venueArt={ANPING:{crew:{key:'ANPING_TAVERN',asset:'art/ART-CN-ANPING-TAVERN-01.png',title:'安平 · 酒馆',caption:'水手们正在谈论下一趟航程。招募前请查看签约费用与航次工资。'}}};
function scene(port,tab){return venueArt[port]?.[tab]||null;}
function enter(port,previous,next){return previous!==next?scene(port,next)?.key||null:null;}
function news(port,stage){if(port==='ANPING')return stage<5?'林伯潮：别急着出港。船引、货主和工资都得先弄清楚。':'酒客：澳门的瓷器买价比安平高，但别忘了补给与工钱。';if(port==='MACAU')return stage<7?'伙计：郑氏商号等着六箱受托瓷器，交货后再谈私人生意。':'梁小川：货栈的活我做够了，若缺人手，可以来谈签约。';return '商客：先核对本地库存与报价，再决定下一趟航程。';}
const api={scene,enter,news};if(typeof module==='object'&&module.exports)module.exports=api;else root.Venues=api;
})(globalThis);
