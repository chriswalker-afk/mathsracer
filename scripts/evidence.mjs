import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root='evidence';
const records=[];
for(const view of (await readdir(root)).filter(x=>/^\d+x\d+$/.test(x)).sort()){
 const [width,height]=view.split('x').map(Number);
 for(const name of (await readdir(root+'/'+view)).filter(x=>x.endsWith('.png')).sort()){
  const path=root+'/'+view+'/'+name, data=await readFile(path);
  if(data.readUInt32BE(16)!==width||data.readUInt32BE(20)!==height)throw Error('Wrong screenshot dimensions: '+path);
  records.push({path,width,height,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')});
  // Log exact PNG transport in small lines for independent visual inspection.
  if(process.env.PNG_TRANSPORT==='1'&&(name==='02-selection.png'||name==='05-scene.png')){
   const encoded=data.toString('base64');const chunks=encoded.match(/.{1,3000}/g);
   for(let i=0;i<chunks.length;i++)console.log('PNG64 '+path+' '+i+'/'+chunks.length+' '+chunks[i]);
  }
 }
}
if(records.length!==6)throw Error('Expected six original screenshots per viewport job, got '+records.length);
const manifest={commit:process.env.GITHUB_SHA??'local',head:process.env.HEAD_SHA??'local',records};
await writeFile(root+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');console.log('EVIDENCE_MANIFEST '+JSON.stringify(manifest));
