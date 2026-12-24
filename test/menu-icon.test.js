import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

test('workspace menu action resolves to the registered native settings icon', () => {
  const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  let client, menu
  const registered = new Map()
  const IconSlidersTwoOutlineRegular = () => {}
  const store = {getSnapshot: () => ({items:[{workspaceId:'test'}]}), subscribe: () => () => {}}
  const slots = {
    inject(name, fn) { assert.equal(name, 'contextMenu.icon'); return fn() },
    register({name, key}, Icon) {
      assert.equal(name, 'contextMenu.icon')
      registered.set(key, Icon)
      return () => registered.delete(key)
    },
  }
  const services = {slots, workspaces:{list:store}, configForms:{get:()=>store},
    contextMenus:{register(contribution){menu=contribution;return ()=>{}}}, remote:{}}
  runInNewContext(source, {
    window:{__ModuleLoader__:{load({factory}){client=factory(name=>{
      assert.equal(name, '@deepseek-ai/dsh-client-ui-primitives')
      return {IconSlidersTwoOutlineRegular}
    })}}},
    document:{createElement:()=>({remove(){}}), querySelectorAll:()=>[], head:{append(){}}, body:{}},
    MutationObserver:class {observe(){} disconnect(){}},
  })
  let cleanup
  client.apply({get: name=>services[name], effect: fn=>{cleanup=fn()}})
  assert.equal(menu.target,'workspace')
  assert.equal(menu.resolve({workspaceId:'missing'}).length,0)
  const actions = menu.resolve({workspaceId:'test'})
  assert.equal(actions.length,1)
  assert.equal(actions[0].label,'默认模型设置')
  assert.equal(typeof actions[0].run,'function')
  assert.equal(registered.get(actions[0].icon?.key),IconSlidersTwoOutlineRegular)
  cleanup()
})
