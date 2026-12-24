import {test} from 'node:test'
import assert from 'node:assert/strict'
import {workspaceRoots} from '../policy.js'
import {effectiveRule} from '../inheritance.js'
const rule = {workspaceId:'p',enabled:true,shareWithChildren:true,provider:'fixture',model:'parent'}
test('0.4 registry environment main directory is authoritative, never the other mounted directories',()=>{
 const items=[{id:'p',defaultEnvironmentId:'p-env'},{id:'c',defaultEnvironmentId:'c-env'},{id:'other',defaultEnvironmentId:'o-env'}]
 const envs=new Map([['p-env',['/root','/unrelated']],['c-env',['/root/child']],['o-env',['/unrelated/child']]])
 const registry={list:()=>items,environments:{mainDirectory:id=>envs.get(id)[0]}}
 const roots=workspaceRoots(registry)
 assert.equal(effectiveRule('c',roots,[rule]).source.id,'p')
 assert.deepEqual(effectiveRule('other',roots,[rule]),{})
 envs.get('p-env').reverse()
 const moved=workspaceRoots(registry)
 assert.deepEqual(effectiveRule('c',moved,[rule]),{})
 assert.equal(effectiveRule('other',moved,[rule]).source.id,'p')
})
test('older host registry without environments uses the unchanged workspace path',()=>{
 const rows=[{id:'p',path:'/older'},{id:'c',path:'/older/child'}]
 assert.equal(effectiveRule('c',workspaceRoots({list:()=>rows}),[rule]).source.id,'p')
})
