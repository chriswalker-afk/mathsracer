import { ROSTER } from './roster.ts';
import { sceneForRacer } from './scenes/index.ts';
export type Screen = 'title'|'opening'|'select'|'intro'|'countdown'|'scene'|'result';
export interface Preferences { readonly muted: boolean; readonly reducedMotion: boolean; readonly crt: boolean }
export interface GameState { readonly screen: Screen; readonly racerId: string; readonly session: number; readonly preferences: Preferences }
export type Event = { type: 'start'|'skip-opening'|'confirm'|'back'|'replay'|'title' } | { type: 'select'; id: string } | { type: 'elapsed'; screen: Screen; session: number } | { type: 'preference'; key: keyof Preferences; value: boolean };
export const initialState = (preferences: Preferences): GameState => ({screen:'title',racerId:ROSTER[0].id,session:0,preferences});
const advance: Partial<Record<Screen,Screen>> = {opening:'select',intro:'countdown',countdown:'scene',scene:'result'};
export function reduce(state: GameState,event: Event): GameState {
  switch(event.type) {
    case 'start': return state.screen === 'title' ? {...state,screen:'opening',session:state.session+1} : state;
    case 'skip-opening': return state.screen==='opening'?{...state,screen:'select',session:state.session+1}:state;
    case 'select': return state.screen === 'select' && ROSTER.some(r=>r.id===event.id) && state.racerId!==event.id ? {...state,racerId:event.id} : state;
    case 'confirm': return state.screen === 'select' ? {...state,screen:'intro',session:state.session+1} : state;
    case 'elapsed': {
      if (state.screen !== event.screen || state.session !== event.session) return state;
      const beforeCountdown = state.screen === 'intro' && sceneForRacer(state.racerId)?.startsBeforeCountdown;
      const next = beforeCountdown ? 'scene' : advance[state.screen];
      return next ? {...state,screen:next} : state;
    }
    case 'back': return state.screen === 'title' ? state : {...state,screen:state.screen==='select'||state.screen==='opening'?'title':'select',session:state.session+1};
    case 'title': return state.screen==='title'?state:{...state,screen:'title',session:state.session+1};
    case 'replay': return state.screen === 'result' ? {...state,screen:'intro',session:state.session+1} : state;
    case 'preference': return typeof event.value==='boolean' && Object.hasOwn(state.preferences,event.key) && state.preferences[event.key]!==event.value ? {...state,preferences:{...state.preferences,[event.key]:event.value}} : state;
    default: return state;
  }
}
export const PREFERENCE_KEY = 'faculty-grand-prix.preferences.v1';
export function readPreferences(storage: Pick<Storage,'getItem'> | undefined, systemReduced=false): Preferences {
  const fallback: Preferences={muted:true,reducedMotion:systemReduced,crt:false};
  try {
    const stored=JSON.parse(storage?.getItem(PREFERENCE_KEY) ?? 'null');
    if(!stored || typeof stored!=='object')return fallback;
    return {muted:typeof stored.muted==='boolean'?stored.muted:fallback.muted,reducedMotion:typeof stored.reducedMotion==='boolean'?stored.reducedMotion:fallback.reducedMotion,crt:typeof stored.crt==='boolean'?stored.crt:fallback.crt};
  }catch{return fallback;}
}
export function writePreferences(storage:Pick<Storage,'setItem'>|undefined,preferences:Preferences): boolean {
  try { if(!storage)return false; storage.setItem(PREFERENCE_KEY,JSON.stringify(preferences)); return true; }catch{return false;}
}
