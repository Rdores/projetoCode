import fs from 'node:fs'
import '../../ep002/production/prepare.mjs'
const src='../ep002/'
fs.cpSync(src+'scenes','base/scenes',{recursive:true})
fs.cpSync(src+'production/last-scene.mjs','base/production/last-scene.mjs')
fs.cpSync('assets/runtime.mjs','base/assets/runtime.mjs')
fs.writeFileSync('base/state.mjs','export default '+fs.readFileSync(src+'production/last-state.json'))
const {duration}=JSON.parse(fs.readFileSync('audio/edit.json'))
fs.writeFileSync('index.html',fs.readFileSync(src+'index.html','utf8').replaceAll('147',duration).replaceAll('ep002','ep003'))
