import { GoogleGenAI } from '@google/genai';
import { readFileSync, writeFileSync } from 'node:fs';
const [output, voice = 'Charon', style = 'Brazilian Portuguese, natural and clear'] = process.argv.slice(2);
const text = readFileSync(0, 'utf8').trim();
if (!output || !text || !process.env.GEMINI_API_KEY) throw new Error('Informe saída, texto via stdin e GEMINI_API_KEY');
let diagnostic;
const inspectedFetch=async (url,options)=>{
 const response=await fetch(url,options);
 if(response.status===429){
  let body;
  try{body=await response.clone().json()}catch{body={}}
  const error=body?.error||{};
  const details=Array.isArray(error.details)?error.details:[];
  diagnostic={
   status:response.status,
   retryAfter:response.headers.get('retry-after'),
   retryAfterMs:response.headers.get('retry-after-ms'),
   code:error.status,
   message:String(error.message||'').slice(0,700),
   quota:details.filter(x=>String(x['@type']||'').includes('QuotaFailure'))
    .flatMap(x=>x.violations||[]).map(x=>({
     quotaMetric:x.quotaMetric,quotaId:x.quotaId,quotaValue:x.quotaValue,
     subject:x.subject
    })),
   retryDelay:details.find(x=>String(x['@type']||'').includes('RetryInfo'))?.retryDelay||null
  };
 }
 return response;
};
const client = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY,httpOptions:{
 apiVersion:'v1beta',fetch:inspectedFetch,retryOptions:{attempts:1}
}});
try{
const result = await client.interactions.create({
 model:'gemini-3.8-flash-tts',
 input:[{type:'user_input',content:[{type:'text',text,annotations:[{type:'speech_metadata',style}]}]}],
 response_format:{type:'audio'},
 generation_config:{speech_config:[{voice}]}
});
if (!result.output_audio?.data) throw new Error('Gemini não retornou áudio');
const wav=Buffer.from(result.output_audio.data,'base64');
if(wav.length<44 || wav.toString('ascii',0,4)!=='RIFF' || wav.toString('ascii',8,12)!=='WAVE') throw new Error('Resposta não é WAV válido');
writeFileSync(output,wav);
}catch(error){
 if(diagnostic)console.error('GEMINI_QUOTA_DIAGNOSTIC='+JSON.stringify(diagnostic));
 else console.error(`GEMINI_REQUEST_ERROR=${JSON.stringify({status:error.status||null,
  message:String(error.message||'').slice(0,500)})}`);
 process.exitCode=1;
}
