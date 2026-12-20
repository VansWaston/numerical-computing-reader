const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const katex = require('./vendor/katex/dist/katex.min.js')
process.chdir(__dirname)
const ctx = vm.createContext({})
function load(file) {
  vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
load('data.js')
load('course.js')
load('notes.js')
const decks=vm.runInContext('decks',ctx)
const sets = {question:new Set(),example:new Set(),derivation:new Set(),explanation:new Set()}
const formulas=new Set()
let count=0
for (const [i,d] of decks.entries()){
  load('notes/'+i+'.js')
  assert(fs.existsSync('ppt/'+d.file))
  assert.equal(d.sections[0].p,1)
  for(const s of d.sections) {
    assert(s.p<=s.end && s.end<=d.notes.length && s.q && s.a, i+' '+s.title)
  }
  for (const [j,n] of d.notes.entries()){
    const key=i+'/p'+(j+1)
    assert(fs.existsSync('slides/'+i+'/'+(j+1)+'.webp'),key)
    assert.equal(d.sections.filter(s=>s.p<=j+1 && j+1<=s.end).length,1,key)
    assert(n.question.endsWith('？'), key)
    for(const [field,seen] of Object.entries(sets)){
      assert(!seen.has(n[field]),key+' 重复 '+field+' '+n[field])
      seen.add(n[field])
    }
    katex.renderToString(n.reference,{throwOnError:true,strict:"error"})
    if(!formulas.has(n.formula)) {
      katex.renderToString(n.formula,{throwOnError:true,strict:'error'})
      formulas.add(n.formula)
    }
    count++
  }
}
console.log(decks.length,'份课件',count,'页及自测',formulas.size,'条本页公式')
