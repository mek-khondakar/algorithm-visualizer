import {test} from 'node:test';import assert from 'node:assert/strict';import {framesFor,parseArray} from './logic.js';
test('all sorting algorithms sort correctly and preserve input',()=>{for(let kind of ['bubble','selection','insertion']){const a=[9,1,7,1,2];const frames=framesFor(kind,a);assert.deepEqual(frames.at(-1).values,[1,1,2,7,9]);assert.deepEqual(a,[9,1,7,1,2]);}});
test('binary search finds and misses accurately',()=>{let f=framesFor('binary',[7,2,9,3],7).at(-1);assert.equal(f.values[f.found],7);assert.equal(framesFor('binary',[1,2,5],3).at(-1).found,-1);});
test('invalid arrays rejected',()=>{assert.deepEqual(parseArray('8, 1, 4'),[8,1,4]);assert.throws(()=>parseArray('1,,2'));assert.throws(()=>parseArray('1,101'));});
