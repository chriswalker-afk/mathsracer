// Original PR01 pixel artwork. All coordinates are logical pixels, no external art.
export const rect=(x:number,y:number,w:number,h:number,fill:string)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
const group=(id:string,content:string)=>'<g data-layer="'+id+'">'+content+'</g>';
export const path=(d:string,fill:string)=>'<path d="'+d+'" fill="'+fill+'"/>';
const palette=['#ec3c80','#ffce46','#5bdcf3','#f5e4c8','#79d25c','#f26f38','#7869df','#2268b4'];
const glyphs:Record<string,string[]>={
 A:['01110','11011','11011','11111','11011','11011','11011'],C:['01111','11000','11000','11000','11000','11000','01111'],D:['11110','11011','11011','11011','11011','11011','11110'],F:['11111','11000','11000','11110','11000','11000','11000'],G:['01111','11000','11000','11011','11011','11011','01111'],I:['11111','00100','00100','00100','00100','00100','11111'],L:['11000','11000','11000','11000','11000','11000','11111'],N:['11001','11101','11101','11011','11011','11001','11001'],P:['11110','11011','11011','11110','11000','11000','11000'],R:['11110','11011','11011','11110','11010','11011','11011'],T:['11111','01110','01110','01110','01110','01110','01110'],U:['11011','11011','11011','11011','11011','11011','01110'],X:['11011','11011','01110','00100','01110','11011','11011'],Y:['11011','11011','01110','00100','00100','00100','00100']
};
function bitmap(text:string,unit:number,x:number,y:number,colors:string[]):string{
 return text.split('').map((letter,i)=>(glyphs[letter]??[]).map((row,j)=>row.split('').map((p,k)=>p==='1'?rect(x+(i*6+k)*unit+(6-j)*unit/2,y+j*unit,unit,unit,colors[j]):'').join('')).join('')).join('');
}
function checker(x:number,y:number,cols:number,rows:number,size:number):string{
 return Array.from({length:cols*rows},(_,i)=>rect(x+(i%cols)*size,y+Math.floor(i/cols)*size,size,size,((i%cols)+Math.floor(i/cols))%2===0?'#f9f5da':'#101b42')).join('');
}
export function brandMark():string{
 const top=['#ffffff','#ffffff','#e6f6ff','#c7e7ff','#a9d5f4','#82bbe7','#589bd7'];
 const lower=['#fff5a5','#ffe755','#ffda37','#ffc52b','#ff9b24','#fa651e','#eb422c'];
 return '<svg class="brand-mark" aria-hidden="true" viewBox="0 0 320 106" shape-rendering="crispEdges">'+
 path('M5 43 37 10 107 10 88 31 157 31 178 4 310 4 302 16 260 36 314 36 288 97 9 97 25 73 0 73Z','#07102a')+
 path('M208 10 274 1 313 5 318 12 307 24 259 39 289 19 286 15 242 15Z','#e52b35')+
 path('M240 10 285 5 306 8 307 13 287 24 295 12 265 12Z','#ffde36')+
 '<g transform="translate(5 27) skewX(-21)">'+checker(0,0,6,4,7)+'</g>'+
 '<g transform="translate(285 46) skewX(-21)">'+checker(0,0,4,4,7)+'</g>'+
 '<g transform="translate(2 4)">'+bitmap('FACULTY',5,53,4,Array(7).fill('#08112a'))+bitmap('GRAND PRIX',5,13,47,Array(7).fill('#07102a'))+'</g>'+
 bitmap('FACULTY',5,53,4,top)+bitmap('GRAND PRIX',5,13,47,lower)+
 rect(26,91,260,2,'#ffc93c')+rect(38,96,235,3,'#d93832')+'</svg>';
}
function cloud(x:number,y:number,s:number):string {
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M0 9H6V5H13V1H23V4H31V9H41V13H0Z','#aedaff')+path('M3 8H9V5H15V2H23V5H30V9H36V10H3Z','#fff7e5')+'</g>';
}
export function palm(x:number,y:number,s:number):string {
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M-2 37H4V25H3V13H1V3H-2Z','#593950')+path('M0 36H2V17H0Z','#d89c51')+path('M0 2H-8V-2H-17V1H-23V5H-12V3H-5V8H-1V13H2V7H6V4H14V7H21V3H15V-2H7V1H3V-4H-1Z','#124b65')+path('M-1 0H-10V-3H-18V0H-13V2H-5V5H-1V1H4V-2H13V1H18V3H9V1H4V6H2V1Z','#45c765')+path('M-2 0H-4V-5H-9V-8H-15V-5H-7V-2H-3V2H2V-2H8V-6H14V-8H7V-5H2V0Z','#8cda61')+'</g>';
}
function hill(x:number,y:number,w:number,h:number,color:string):string{
 return path('M'+x+' '+(y+h)+'v-'+Math.round(h*.35)+'h'+Math.round(w*.15)+'v-'+Math.round(h*.23)+'h'+Math.round(w*.13)+'v-'+Math.round(h*.42)+'h'+Math.round(w*.24)+'v'+Math.round(h*.26)+'h'+Math.round(w*.17)+'v'+Math.round(h*.45)+'h'+Math.round(w*.31)+'v'+Math.round(h*.29)+'Z',color);
}
function dome(x:number,y:number,w:number):string{
 const h=Math.floor(w/2);
 return '<g transform="translate('+x+' '+y+')">'+rect(Math.floor(w/2)-1,-7,2,7,'#ffea83')+path('M0 '+h+'V'+(h-5)+'H3V'+(h-10)+'H8V5H'+(w-8)+'V'+(h-10)+'H'+(w-3)+'V'+(h-5)+'H'+w+'V'+h+'Z','#dc8b25')+path('M4 '+(h-3)+'V'+(h-8)+'H9V5H'+(w-11)+'V'+(h-9)+'H'+(w-7)+'V'+(h-3)+'Z','#ffdb4a')+rect(0,h,w,3,'#fff2b4')+'</g>';
}
function skyline():string{
 let b=rect(-25,93,440,35,'#157d9a')+rect(-25,97,440,5,'#64c9bd');
 b+=rect(184,74,170,36,'#f4dba1')+rect(184,74,170,4,'#fff7d4')+rect(188,103,162,7,'#ad9165')+dome(242,39,56)+rect(249,70,42,34,'#fff0bc');
 for(let i=0;i<13;i++){let x=191+i*12;b+=rect(x,81,7,20,'#4183a4')+rect(x+1,83,5,11,'#183e6c')+rect(x+1,83,2,10,'#75c9d3');}
 for(const x of [180,348]){b+=rect(x,52,10,58,'#fff1ca')+rect(x-2,53,14,5,'#dba758')+dome(x-4,42,18)+rect(x+3,61,4,8,'#3381a2')+rect(x+3,75,4,13,'#3381a2');}
 b+=rect(221,93,96,13,'#fff0c4')+rect(259,84,20,22,'#1a507e')+rect(264,87,10,19,'#0d2e58')+rect(216,105,105,3,'#ffe1a6');
 return b;
}
function stands(occupied:boolean):string{
 let s=path('M-40 59 146 59 169 74 169 126 -40 126Z','#142655')+path('M-45 55 126 55 162 65 154 74 -45 74Z','#ca255c')+path('M-45 55 126 55 162 65 146 65 124 61 -45 61Z','#ff5a81')+rect(-40,72,193,4,'#513a91')+rect(-40,77,198,3,'#f3d36a');
 for(let i=-1;i<9;i++)s+=rect(i*20,63,12,4,'#ffe687')+rect(i*20+2,64,8,2,'#fff9cd');
 for(let row=0;row<6;row++){s+=rect(-40,82+row*7,204,2,'#4264aa');if(occupied){for(let col=-4;col<27;col++){const x=col*7+(row%2)*3,y=84+row*7,c=palette[((col+12)*13+row*5)%palette.length];s+=rect(x+2,y,2,2,['#f9d9ac','#a45c49','#e49b64'][((col+12)+row)%3])+rect(x+1,y+2,4,3,c)+rect(x+2,y+2,1,3,'#f9f0cc');}}}
 s+=rect(-40,123,213,4,'#f7dfe0')+rect(-40,127,213,4,'#a62e67');
 return s;
}
function fans():string{
 let s='';for(let i=0;i<18;i++){const x=6+(i*23)%146,y=83+(i%5)*7;s+=rect(x,y-4,2,5,palette[i%palette.length])+rect(x+1,y-4,1,1,'#fff1b8');}return s;
}
function barriers():string{
 let s=rect(-32,129,448,17,'#d6e2e4')+rect(-32,129,448,3,'#f7f5db')+rect(-32,142,448,4,'#698ba9');
 for(let i=-3;i<34;i++){let x=i*14;s+=rect(x,132,12,9,i%2===0?'#d6324c':'#e7e5d7')+rect(x,132,12,2,i%2===0?'#ff6d76':'#fff6e8');}
 return s;
}
function road():string{
 let s=rect(-40,146,464,70,'#343a58')+rect(-40,148,464,3,'#515b77')+rect(-40,186,464,2,'#262b48')+rect(-40,208,464,8,'#203b62');
 for(let i=-3;i<33;i++){const x=i*17;s+=rect(x,151,15,3,i%2===0?'#ec4556':'#fff3d6')+rect(x,204,15,4,i%2===0?'#ec4556':'#fff3d6');}
 for(let i=-4;i<20;i++)s+=rect(i*28,177,17,2,'#b5b8c6');
 return s;
}
export function raceCar(body:string,light:string,shadow:string,number:string):string{
 return path('M0 30H5V22H14V15H25L34 5H60L72 15H84V21H91V31H85V36H4V33H0Z','#12152f')+
 rect(-2,34,97,4,'#1b2545')+path('M3 24H17V18H28L37 8H59L69 18H85V24H88V30H80V33H9V30H3Z',body)+
 path('M8 24H84V29H80V32H10V30H8Z',shadow)+path('M17 21H31V17L38 9H58L66 18H72V21Z',light)+
 path('M31 18 39 10H48V18ZM51 10H57L65 18H51Z','#1e3c68')+path('M36 16 40 11H47V13H40L38 16ZM53 11H57L60 14H53Z','#8cd9ff')+
 rect(9,22,11,3,'#ffeaa7')+rect(79,22,7,3,'#fff4ba')+rect(3,26,7,3,'#f35548')+rect(22,24,53,2,light)+rect(39,21,13,10,'#f5edcc')+
 '<text x="45.5" y="28.5" font-size="7" font-family="monospace" font-weight="bold" text-anchor="middle" fill="#1b2342">'+number+'</text>'+
 [19,70].map(x=>'<g transform="translate('+x+' 31)">'+path('M-7 -5H-5V-7H5V-5H7V5H5V7H-5V5H-7Z','#10162b')+'<g data-wheel="">'+rect(-4,-4,8,8,'#7788a2')+rect(-2,-3,4,6,'#c6d8e0')+rect(-3,-1,6,2,'#192e4d')+'</g></g>').join('')+rect(4,18,15,2,'#071c44')+rect(4,15,3,5,'#1a2444');
}
function circuitLayers(cars:string, speed:string, occupied:boolean):string {
 const sky=rect(0,0,384,216,'#236bd8')+Array.from({length:12},(_,i)=>rect(0,i*8,384,8,['#1557c6','#195dce','#2069d7','#2776de','#3182e5','#3c91ea','#4da1ec','#60b4ed','#76c4ee','#8ed4ed','#a4dfec','#c0e9e6'][i])).join('');
 const hills=hill(-30,63,161,40,'#317cae')+hill(80,58,145,45,'#377faa')+hill(220,62,190,41,'#397fa3')+hill(-40,81,170,32,'#258b85')+hill(160,77,240,36,'#24917e');
 return '<defs><clipPath id="circuit-clip"><rect width="384" height="216"/></clipPath></defs><g clip-path="url(#circuit-clip)">'+sky+
 group('clouds',cloud(10,13,1)+cloud(104,23,.8)+cloud(273,13,1.2)+cloud(360,36,.8)+cloud(-50,37,.7))+
 group('hills',hills)+
 '<g data-layer="world">'+group('skyline',skyline()+palm(170,75,1)+palm(371,73,1.1)+palm(329,81,.8))+
 group('stands',stands(occupied)+(occupied?fans():''))+
 group('flags',rect(152,45,2,80,'#172b57')+path('M154 45H166V48H178V59H166V56H154Z','#ffe34a')+path('M154 45H166V48H178V52H166V49H154Z','#ef4e54')+rect(363,56,2,67,'#16375e')+checker(365,56,4,3,4))+
 group('crowd',occupied?fans():'')+group('barriers',barriers())+group('road',road())+
 group('grid',checker(190,153,2,12,4)+checker(222,153,2,12,4))+
 cars+'</g>'+speed+'</g>';
}
export function circuitBackdrop(occupied = true): string {
 return circuitLayers('', '', occupied);
}
export function circuitArt(featuredColor?: string): string {
 const blueCar = featuredColor
  ? raceCar(featuredColor, `color-mix(in srgb, ${featuredColor}, #fff 55%)`, `color-mix(in srgb, ${featuredColor}, #172549 50%)`, '02')
  : raceCar('#2586ea','#87d8ff','#194d9a','02');
 const cars = group('car-red',raceCar('#e73944','#ff9a4c','#99263c','01'))+
  group('car-blue',blueCar)+group('car-gold',raceCar('#f1b82b','#fff08a','#b56b1b','03'));
 const speed = group('speed',Array.from({length:12},(_,i)=>rect((i*37)%384,157+(i*11)%43,10+(i%3)*7,1,'#c1e5ee')).join(''));
 return '<svg class="circuit-art" aria-hidden="true" viewBox="0 0 384 216" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet">'+
  circuitLayers(cars, speed, true)+'</svg>';
}
