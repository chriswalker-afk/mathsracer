import type { Racer } from './roster.ts';
export function avatar(r:Racer):string {
 // Neutral original helmet symbols, deliberately not portraits.
 const head='<path fill="#18223f" d="M5 2h10v2h3v10h-2v3H4v-3H2V4h3z"/><path fill="'+r.color+'" d="M5 3h10v2h2v8h-3v3H6v-3H3V5h2z"/><path fill="#f1f5ff" d="M5 6h10v5H5z"/><path fill="#344463" d="M6 7h8v3H6z"/><path fill="#fff" d="M7 7h3v1H7z"/><path fill="#f5c849" d="M9 3h2v3H9z"/><path fill="#18223f" d="M3 17h14v3H3z"/>';
 return '<svg aria-hidden="true" viewBox="0 0 '+(r.members.length===2?'40 20':'20 20')+'" shape-rendering="crispEdges">'+head+(r.members.length===2?'<g transform="translate(20 0)">'+head.replaceAll(r.color,'#16a7a1')+'</g>':'')+'</svg>';
}
export function sceneArt(color:string):string{
return '<svg class="track-art" aria-hidden="true" viewBox="0 0 320 144" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges"><defs><clipPath id="track-clip"><rect width="320" height="144"/></clipPath></defs><g clip-path="url(#track-clip)">'+
'<path fill="#3b7bf0" d="M0 0h320v144H0z"/><g fill="#d4efff"><path d="M24 15h28v5h14v5H15v-5h9z"/><path d="M186 13h32v6h16v5h-65v-5h17z"/></g>'+
'<g id="camera-layer"><path fill="#285d80" d="M-64 70 0 29 36 51 76 24 140 68 199 32 254 59 292 22 384 64v80H-64z"/><path fill="#267d61" d="M-64 67h448v26H-64z"/><g fill="#183c52"><path d="M5 38h6v35H5zM-2 35h20v6H-2zM19 35h-10v-9h-4v9h-10v5h24zM265 38h6v35h-6zM255 32h27v8h-27zM270 26h5v7h-5z"/></g>'+
'<path fill="#e8d5a3" d="M-64 72h448v17H-64z"/><path fill="#273047" d="M-64 87h448v57H-64z"/><path fill="#555e73" d="M-64 94h448v43H-64z"/><path fill="#fff4d5" d="M-64 90h448v3H-64zM-64 137h448v3H-64z"/>'+
Array.from({length:14},(_,i)=>'<rect x="'+(-48+i*32)+'" y="117" width="16" height="2" fill="#c6c7bb"/>').join('')+
'<path fill="#fff" d="M156 89h8v48h-8z"/><path fill="#18223f" d="M156 91h4v4h-4zM160 95h4v4h-4zM156 99h4v4h-4zM160 103h4v4h-4zM156 107h4v4h-4zM160 111h4v4h-4zM156 115h4v4h-4zM160 119h4v4h-4zM156 123h4v4h-4zM160 127h4v4h-4zM156 131h4v4h-4z"/>'+
'<g id="flag"><path fill="#17223e" d="M287 47h2v36h-2z"/><path fill="#ffd84a" d="M289 47h18v12h-18z"/><path fill="#fff" d="M289 47h6v6h-6zM295 53h6v6h-6z"/></g></g>'+
'<g id="car" transform="translate(30 0)"><path fill="#20283b" d="M-4 114h72v4H-4z"/><path fill="#131a30" d="M0 105h8l10-14h29l13 14h5v11H0z"/><path fill="'+color+'" d="M2 106h8l10-13h26l12 13h5v7H2z"/><path fill="#b8e6ff" d="M23 95h11v10H15zM36 95h9l10 10H36z"/><path fill="#fff3a5" d="M58 107h5v3h-5z"/><g id="wheel-a" transform="translate(13 114)"><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#101525"/><path fill="#aab7cc" d="M-2-4h4v8h-4zM-4-2h6v2h-6z"/></g><g id="wheel-b" transform="translate(51 114)"><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#101525"/><path fill="#aab7cc" d="M-2-4h4v8h-4zM-4-2h6v2h-6z"/></g></g></g></svg>';
}
