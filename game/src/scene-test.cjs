const assert=require('node:assert/strict');const S=require('./scene-illustration.js');
assert.equal(S.sceneFor('ANPING').id,'SC-CN-ANPING-ENTRY');assert.equal(S.sceneFor('MACAU').id,'SC-CN-MACAU-ENTRY');assert.equal(S.sceneFor('unknown'),null);assert.equal(S.sceneFor('ANPING').asset,'art/ART-CN-PORT-ANPING-USER-01.png');console.log('4 scene registry assertions PASS');
