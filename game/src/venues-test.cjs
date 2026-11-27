const assert=require('node:assert/strict'),V=require('./venues.js');
assert.equal(V.enter('ANPING','story','crew'),'ANPING_TAVERN');
assert.equal(V.enter('ANPING','crew','crew'),null);
assert.equal(V.enter('ANPING','story','yard'),null);
assert.equal(V.enter('MACAU','story','crew'),null);
assert.ok(V.news('ANPING',0).includes('船引'));
assert.ok(V.news('MACAU',7).includes('梁小川'));
assert.ok(V.scene('ANPING','crew').asset.endsWith('TAVERN-01.png'));
console.log('7 venue assertions PASS');
