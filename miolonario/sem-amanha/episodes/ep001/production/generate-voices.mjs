// Run from the repository root after GEMINI_API_KEY has been configured as an environment secret.
// One uninterrupted synthesis per speaking character; never pass or log a secret on the CLI.
import {readFileSync, existsSync, mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

const root=resolve('miolonario/sem-amanha/episodes/ep001');
const script=JSON.parse(readFileSync(resolve(root,'audio/falas.json'),'utf8'));
const voiceStyles={
  lucas: 'Brazilian Portuguese, young adult male, naturally casual and introspective. Begin intimate, tired and reflective; become dryly conversational with his friend; end frightened, restrained, nearly whispering. Preserve one consistent voice, no announcer delivery. Speak only the supplied lines.',
  dante: 'Brazilian Portuguese, young adult male, informal, energetic and impulsive. Begin teasing and conversational; grow alarmed and urgent; finish incredulous and impatient. Natural acting with vulnerability beneath the urgency; not a commercial or a narrator. Speak only the supplied lines.',
  clara: 'Brazilian Portuguese, young adult female, spontaneous, direct and natural. Escalate from concern to fear to frustrated urgency, then a quiet urgent warning. Same character throughout, not childish or a narrator. Speak only the supplied lines.'
};
if(script.status!=='script-only; audio and timestamps pending') throw Error('Review dialogue manifest status before synthesis');
if(process.argv.includes('--dry-run')){
  for(const [id,character] of Object.entries(script.characters))
    console.log(`${id}: ${character.lines.length} lines; voice ${character.voice}; original WAV planned`);
  process.exit(0);
}
if(!process.env.GEMINI_API_KEY) {
  console.error('Bloqueio: configure GEMINI_API_KEY como segredo de ambiente; nenhum WAV foi gerado.');
  process.exit(2);
}
const outDir=resolve(root,'audio/original');
mkdirSync(outDir,{recursive:true});
for(const [id,character] of Object.entries(script.characters)){
  const wav=resolve(outDir,`${id}.wav`);
  if(existsSync(wav)){
    console.log(`Preservado: ${id}.wav já existe; não sobrescrever síntese original.`);
    continue;
  }
  const spoken=character.lines.map(line=>line.text).join('\n\n');
  const result=spawnSync(resolve('.venv/bin/python'),[
    resolve('scripts/audio_pipeline.py'),spoken,wav,
    '--voice',character.voice,'--style',voiceStyles[id]
  ],{stdio:'inherit',env:process.env});
  if(result.error)throw result.error;
  if(result.status!==0) {
    console.error(`Falhou síntese/alinhamento de ${id}; preservar arquivos existentes e investigar.`);
    process.exit(result.status||1);
  }
}
