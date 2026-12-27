// Remux Muse H.264/AAC parts in the browser. No transcoding or third-party uploads.
import {Input,BlobSource,MP4,Output,Mp4OutputFormat,BufferTarget,
 EncodedVideoPacketSource,EncodedAudioPacketSource,EncodedPacketSink} from 'mediabunny';

export async function join(parts){
 const target=new BufferTarget();
 const out=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target});
 const video=new EncodedVideoPacketSource('avc'),audio=new EncodedAudioPacketSource('aac');
 out.addVideoTrack(video);out.addAudioTrack(audio);
 await out.start();
 let offset=0;
 const configs=new Map();
 async function copy(track,dest,limit){
  if(!track)throw Error('Missing media track');
  const cfg=await track.getDecoderConfig();
  if(!cfg)throw Error('Unsupported encoding');
  const signature=[cfg.codec,cfg.codedWidth,cfg.codedHeight,cfg.sampleRate,cfg.numberOfChannels,...new Uint8Array(cfg.description)].join(',');
  if(configs.has(dest)&&configs.get(dest)!==signature)throw Error('Different encoding settings');
  configs.set(dest,signature);
  const first=await track.getFirstTimestamp();
  let count=0,end=0;
  for await(const packet of new EncodedPacketSink(track).packets()){
   if(dest===audio&&packet.timestamp<-.0001)continue;
   const time=packet.timestamp-(dest===audio?Math.max(0,first):first);
   if(time>=limit-.00001)continue;
   const length=Math.min(packet.duration,limit-time);
   await dest.add(packet.clone({timestamp:time+offset,duration:length}),count===0?{decoderConfig:cfg}:undefined);
   end=Math.max(end,time+length);count++;
  }
  if(!count)throw Error('Empty track');
  return end;
 }
 for(const part of parts){
  const input=new Input({source:new BlobSource(part),formats:[MP4]});
  try{
   const v=await input.getPrimaryVideoTrack(),a=await input.getPrimaryAudioTrack();
   if(!v||!a)throw Error('Missing audio or video');
   const length=(await v.computeDuration())-await v.getFirstTimestamp();
   const [actual]=await Promise.all([copy(v,video,length),copy(a,audio,length)]);
   offset+=actual;
  }finally{input.dispose()}
 }
 await out.finalize();
 return new Blob([target.buffer],{type:'video/mp4'});
}
