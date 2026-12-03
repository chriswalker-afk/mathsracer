import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root='evidence';
const records=[];
const viewports = (await readdir(root)).filter(x=>/^\d+x\d+$/.test(x)).sort();
if (viewports.length === 0) throw Error('Expected screenshot evidence for at least one viewport');
for(const view of viewports){
 const [width,height]=view.split('x').map(Number);
 const screenshots = (await readdir(root+'/'+view)).filter(x=>x.endsWith('.png')).sort();
 if (screenshots.length !== 13) throw Error(`Expected 13 original screenshots for ${view}, found ${screenshots.length}`);
 for(const name of screenshots){
  const path=root+'/'+view+'/'+name, data=await readFile(path);
  if(data.readUInt32BE(16)!==width||data.readUInt32BE(20)!==height)throw Error('Wrong screenshot dimensions: '+path);
  records.push({path,width,height,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')});
  // Log exact PNG transport in small lines for independent visual inspection.
  if(process.env.PNG_TRANSPORT==='1'){
   const encoded=data.toString('base64');const chunks=encoded.match(/.{1,3000}/g);
   for(let i=0;i<chunks.length;i++)console.log('PNG64 '+path+' '+i+'/'+chunks.length+' '+chunks[i]);
  }
 }
}
const manifest={commit:process.env.GITHUB_SHA??'local',head:process.env.HEAD_SHA??'local',records};
await writeFile(root+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');console.log('EVIDENCE_MANIFEST '+JSON.stringify(manifest));
