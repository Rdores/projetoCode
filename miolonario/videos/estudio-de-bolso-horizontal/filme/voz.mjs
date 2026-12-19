import { readFile, writeFile, access, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const directory = resolve(process.argv[2], 'voz');
const model = process.argv[3];
const supported = new Set(['gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts']);
if (!supported.has(model)) throw new Error('Informe um modelo Gemini TTS gratuito autorizado.');
const key = process.env.GEMINI_API_KEY;
if (!key) throw new Error('GEMINI_API_KEY indisponível.');
await mkdir(directory, { recursive: true });
const lines = (await readFile(new URL('./roteiro.tsv', import.meta.url), 'utf8')).trim()
  .split('\n').map((row) => row.split('\t'));
const groups = [
  { ids: ['08', '09', '10'], style: 'curious, warm and gently playful, building energy without a presenter voice' },
  { ids: ['11'], style: 'intimate and personal, sincere, a brief moment of dry humor, always conversational' },
  { ids: ['12', '13'], style: 'warm and sincere, quiet inspiration, never a commercial voice' }
];
const exists = async (file) => access(file).then(() => true, () => false);

for (const group of groups) {
  const existing = await Promise.all(group.ids.map((id) => exists(join(directory, `${id}.wav`))));
  if (existing.every(Boolean)) continue;
  const selected = group.ids.filter((_, i) => !existing[i]);
  const name = selected.join('-');
  const file = join(directory, `${name}.wav`);
  if (await exists(file)) continue;
  const text = lines.filter(([id]) => selected.includes(id)).map(([, , , words]) => words).join('\n\n');
  const style = `Brazilian Portuguese, youthful adult friend, naturally paced Brazilian conversation, ${group.style}.
Read the given text exactly once. Pause briefly at paragraph breaks. Keep output in Brazilian Portuguese.`;
  const options = { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key } };
  const interactions = model.startsWith('gemini-3.8');
  const url = interactions ? 'interactions' : `models/${model}:generateContent`;
  options.body = JSON.stringify(interactions ? {
    model,
    input: [{ type: 'user_input', content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style }] }] }],
    response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: 'Achird' }] }
  } : {
    contents: [{ parts: [{ text: `${style}\n\nSCRIPT:\n${text}` }] }],
    generationConfig: { responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Achird' } } } }
  });
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/${url}`, options);
  const raw = (await response.text()).replaceAll(key, '[REDACTED]');
  const result = JSON.parse(raw);
  if (!response.ok) {
    const diagnostic = { model, status: response.status, retryAfter: response.headers.get('retry-after'),
      date: response.headers.get('date'), body: result };
    console.error(JSON.stringify(diagnostic, null, 2));
    throw new Error(`Gemini HTTP ${response.status}; nenhuma tentativa adicional disparada.`);
  }
  const data = result.output_audio?.data ?? result.outputs?.find((o) => o.type === 'audio')?.data ??
    result.steps?.flatMap((o) => o.content ?? []).find((o) => o.type === 'audio')?.data ??
    result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!data) throw new Error(`Sem áudio para ${name}; resposta: ${Object.keys(result).join(', ')}`);
  let wav = Buffer.from(data, 'base64');
  if (wav.toString('ascii', 0, 4) !== 'RIFF') {
    const header = Buffer.alloc(44);
    header.write('RIFF'); header.writeUInt32LE(wav.length + 36, 4); header.write('WAVEfmt ', 8);
    header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
    header.writeUInt32LE(24000, 24); header.writeUInt32LE(48000, 28);
    header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write('data', 36);
    header.writeUInt32LE(wav.length, 40);
    wav = Buffer.concat([header, wav]);
  }
  await writeFile(file, wav, { flag: 'wx' });
  await writeFile(join(directory, `${name}.model`), `${model}\tAchird\n`, { flag: 'wx' });
  console.log(`${name}: ${model} / Achird — ${wav.length} bytes`);
}
