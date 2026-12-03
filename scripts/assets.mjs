import {readdir,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const portraitDirectory = 'src/portraits';
const portraits = (await readdir(portraitDirectory)).filter(file => file.endsWith('.png')).sort();
if (portraits.length !== 16) throw Error(`Expected 16 individual racer portraits, found ${portraits.length}`);
const sceneDirectory = 'src/scenes';
const scenes = (await readdir(sceneDirectory)).filter(file => file.endsWith('.ts')).sort();
const spriteDirectory = `${sceneDirectory}/sprites`;
const sprites = (await readdir(spriteDirectory)).filter(file => file.endsWith('.png')).sort();
const paths=[
 'docs/concept-art/racer-select-approved.png', 'src/arcade-art.ts', 'src/attract.ts',
 'src/timeline.ts', 'src/audio.ts', 'src/music.ts', 'src/race.ts',
 'public/favicon.png',
 ...scenes.map(file => `${sceneDirectory}/${file}`),
 ...sprites.map(file => `${spriteDirectory}/${file}`),
 ...portraits.map(file => `${portraitDirectory}/${file}`),
];
const records=[];for(const path of paths){const bytes=await readFile(path);records.push({path,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});}
if(records[0].sha256!=='08b92ec9b44c5edfda8a6e877aae0fac68a1e29e42f822583d8e98be0ce97265')throw Error('Approved concept checksum mismatch');
console.log('ASSET_MANIFEST '+JSON.stringify({head:process.env.HEAD_SHA??'local',records}));
