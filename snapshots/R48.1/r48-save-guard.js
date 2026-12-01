/* R48: validate the industry-specific insight and wine-market payloads before local save restore/write. */
(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports?require('./industry-insight.js'):root.IndustryInsight,typeof module==='object'&&module.exports?require('./wine-market.js'):root.WineMarket);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.R48SaveGuard=api;
})(globalThis,(IndustryInsight,WineMarket)=>{
  function valid(state){
    if(!state||typeof state!=='object'||!IndustryInsight||!WineMarket)return false;
    try{const insightOK=IndustryInsight.valid(state)&&WineMarket.valid(state);if(!insightOK)return false;const trial=!!state.industryInsight?.alcohol?.trialDay;const market=!!state.wineMarket;return trial===market;}catch(_){return false;}
  }
  return {valid};
});