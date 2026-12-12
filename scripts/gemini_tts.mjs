import { GoogleGenAI } from '@google/genai';
import { readFileSync, writeFileSync } from 'node:fs';
const [output, voice = 'Charon', style = 'Brazilian Portuguese, natural and clear'] = process.argv.slice(2);
const text = readFileSync(0, 'utf8').trim();
if (!output || !text || !process.env.GEMINI_API_KEY) throw new Error('Informe saída, texto via stdin e GEMINI_API_KEY');
const client = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY,httpOptions:{apiVersion:'v1beta'}});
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
