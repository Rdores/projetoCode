import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const cast=JSON.parse(fs.readFileSync('../../casting.json')).characters
const roles=[
 ['C','Leda','Start whispering in danger, then think aloud, unsure but quick. Finally anxious for your mother.'],
 ['L','Zubenelgenubi','First word sharply urgent, then winded, quiet shock, guilt in the last replies.'],
 ['D','Fenrir','Driving. First relieved and shaken, dry humor, later distracted and worried, end urgent but gentle.'],
 ['M','Sulafat','Mother, 45, warm low intimate hurried voice message, hiding, trying not to frighten your daughter.'],
 ['R01','Orus','Local civil bulletin, male 40, measured firm, live emergency broadcast.'],
 ['R02','Aoede','Woman field reporter 32 from Recife, natural local Pernambuco accent, live anxious and slightly breathless.']
]
const lines=[...fs.readFileSync('roteiro.md','utf8').matchAll(/^\*\*(\w\d\d) — .*?:\** (.+)$/gm)].map(([,id,text])=>({id,text:text.replace(/^\*\* ?/,'')}))
fs.mkdirSync('audio/original',{recursive:true})
for(const [key,voice,direction] of roles){
 const style=`Brazilian Portuguese. ${cast.find(c=>c.voice===voice)?.style||''} Realistic film acting. ${direction} Leave one second of silence between separate dialogue paragraphs.`
 const take=lines.filter(l=>l.id.startsWith(key)),file='audio/original/'+key
 if(fs.existsSync(file+'.wav'))continue
 fs.writeFileSync(file+'.json',JSON.stringify({voice,style,take},null,2))
 const result=spawnSync('node',['../../../../scripts/gemini_tts.mjs',file+'.wav',voice,style],{input:take.map(l=>l.text).join('\n\n'),encoding:'utf8'})
 console.log(key,take.length,result.status,result.stderr.replaceAll(process.env.GEMINI_API_KEY,'***').slice(-500))
 if(result.status)break
}
