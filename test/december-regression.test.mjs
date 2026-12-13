import test from 'node:test';
import assert from 'node:assert/strict';
import { assessDeMinimisRisk } from '../src/index.mjs';
test('invalid aid amounts cannot reach the evaluator',async()=>{
  const base={id:'fixture',text:'synthetic',source:{url:'https://example.org/docs',date:'2026-12-13'}};
  const provider={decide(){assert.fail('provider called');}};
  for (const value of ['0',-1,Number.NaN,Number.POSITIVE_INFINITY,null]) {
    await assert.rejects(assessDeMinimisRisk({...base,newAidEur:value},provider),/Invalid aid amount/);
  }
  assert.equal((await assessDeMinimisRisk({...base,newAidEur:0},provider)).decision,'no_effect');
});
