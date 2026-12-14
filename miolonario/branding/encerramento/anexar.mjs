import { execFileSync } from 'node:child_process';
import { existsSync, linkSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const official = fileURLToPath(new URL('segue-miolonario.mp4',import.meta.url));
const [input, output, option, ...extra] = process.argv.slice(2);
const matte = '0x172e32';
const fps = 30;

function probe(path) {
  const { streams } = JSON.parse(execFileSync('ffprobe',[
    '-v','error','-show_streams','-show_data_hash','sha256','-of','json',path,
  ],{encoding:'utf8'}));
  const video = streams.find(s=>s.codec_type==='video' && !s.disposition?.attached_pic);
  const audio = streams.find(s=>s.codec_type==='audio');
  if (!video) throw new Error(`Nenhum vídeo encontrado: ${path}`);
  const durations = [Number(video.duration), Number(audio?.duration)].filter(Number.isFinite);
  // Some containers report duration only on the container, not the stream.
  const formatDuration = durations.length === (audio ? 2 : 1) ? 0 : Number(execFileSync('ffprobe',[
    '-v','error','-show_entries','format=duration','-of','csv=p=0',path,
  ],{encoding:'utf8'}));
  const duration = Math.max(formatDuration || 0, ...durations);
  if (!(duration>0)) throw new Error(`Duração inválida: ${path}`);
  return { streams, video, audio, duration };
}

const videoKeys = ['codec_name','codec_tag_string','profile','level','width','height','pix_fmt',
  'sample_aspect_ratio','field_order','r_frame_rate','avg_frame_rate','time_base',
  'color_range','color_space','color_transfer','color_primaries','extradata_hash'];
const audioKeys = ['codec_name','codec_tag_string','profile','sample_rate','channels','channel_layout',
  'time_base','extradata_hash'];

function canCopy(first, second) {
  return [first,second].every(({streams,video,audio}) =>
    streams.length===2 && streams[0]===video && streams[1]===audio &&
    video.codec_name==='h264' && audio.codec_name==='aac' &&
    !video.side_data_list?.length && [video,audio].every(s=>Number(s.start_time)===0) &&
    Math.abs(Number(video.duration)-Number(audio.duration))<0.5/fps) &&
    videoKeys.every(key=>first.video[key]===second.video[key]) &&
    audioKeys.every(key=>first.audio[key]===second.audio[key]);
}

function ffmpeg(args) {
  execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-nostdin',...args],{stdio:'inherit'});
}

function normalizedFilters(clip, i, fade) {
  const seconds = Math.ceil(clip.duration*fps-0.00001)/fps;
  const video = [
    'setpts=PTS-STARTPTS','fps=30',
    "scale=w='trunc(min(720,1280*dar)/2)*2':h='trunc(min(1280,720/dar)/2)*2'",
    `pad=720:1280:(ow-iw)/2:(oh-ih)/2:${matte}`,'setsar=1','format=yuv420p',
    `tpad=stop_mode=clone:stop_duration=${seconds}`,`trim=duration=${seconds}`,
  ];
  if (fade) {
    const length=Math.min(0.43,seconds);
    video.push(`fade=t=out:st=${seconds-length}:d=${length}:color=${matte}`);
  }
  const audio = clip.audio ?
    `[${i}:${clip.audio.index}]asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,apad` :
    'anullsrc=r=48000:cl=stereo';
  return [
    `[${i}:${clip.video.index}]${video.join(',')}[v${i}]`,
    `${audio},atrim=duration=${seconds}[a${i}]`,
  ];
}

function main() {
  if (!input || !output || (option && option!=='--suave') || extra.length || !/\.mp4$/i.test(output)) {
    throw new Error('Uso: node anexar.mjs EPISODIO SAIDA.mp4 [--suave]');
  }
  const source=resolve(input), target=resolve(output);
  if (existsSync(target) || source===target) throw new Error(`A saída já existe: ${target}`);
  const episode=probe(source), ending=probe(official);
  const temp=mkdtempSync(join(dirname(target),'.miolonario-'));
  try {
    const exportPath=join(temp,'final.mp4');
    if (!option && canCopy(episode,ending)) {
      symlinkSync(source,join(temp,'episodio.mp4'));
      symlinkSync(official,join(temp,'vinheta.mp4'));
      const list=join(temp,'concat.txt');
      writeFileSync(list,"ffconcat version 1.0\nfile 'episodio.mp4'\nfile 'vinheta.mp4'\n");
      ffmpeg(['-f','concat','-safe','1','-i',list,'-c','copy','-movflags','+faststart',exportPath]);
      console.log('Vídeo e áudio combinados sem recodificação.');
    } else {
      const filters = [
        ...normalizedFilters(episode,0,option==='--suave'),
        ...normalizedFilters(ending,1,false),
        '[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]',
      ];
      ffmpeg(['-i',source,'-i',official,'-filter_complex_threads','2','-filter_complex',filters.join(';'),
        '-map','[v]','-map','[a]','-c:v','libx264','-preset','fast','-crf','17','-threads:v','2',
        '-c:a','aac','-b:a','192k','-movflags','+faststart',exportPath]);
      console.log('Exportação normalizada: 720 × 1280, 30 fps, H.264 e AAC estéreo.');
    }
    // Publish atomically on the same filesystem without replacing any existing file.
    linkSync(exportPath,target);
    console.log(target);
  } finally {
    rmSync(temp,{recursive:true,force:true});
  }
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode=1;
}
