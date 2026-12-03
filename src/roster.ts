export interface Racer {
  readonly id: string;
  readonly name: string;
  readonly members: readonly string[];
  readonly nickname: string;
  readonly color: string;
  readonly stats: readonly [number, number, number, number];
}
const racer = (id: string, name: string, nickname: string, color: string, stats: Racer['stats'], members: readonly string[] = [name]): Racer => Object.freeze({ id, name, nickname, color, stats: Object.freeze(stats), members: Object.freeze(members) });
export const ROSTER: readonly Racer[] = Object.freeze([
  racer('chris','Chris','The Navigator','#3971ef',[8.5,7.5,8,9]),
  racer('asaf','Asaf','Aqua Racer','#00a7b8',[8,8,7,8.5]),
  racer('adey','Adey','The Parking Pro','#58b546',[7.5,8.5,7,8]),
  racer('ed','Ed','Jurassic Driver','#e5b138',[8,7,8.5,9]),
  racer('john','John','Orange Lightning','#e56e1f',[9,7.5,8.5,8]),
  racer('kaifa','Kaifa','Zen Master','#bc68dc',[7.5,9,7.5,9]),
  racer('naomi','Naomi','The Globetrotter','#16a7a1',[8,8,8,8.5]),
  racer('paul-a','Paul A','The Expeditioner','#397eca',[7.5,9,7,8]),
  racer('phil','Phil','The Late Braker','#8f6ade',[8.5,8,7.5,8]),
  racer('rachel-b','Rachel B','The Mechanic','#4276ed',[8,8.5,7.5,8.5]),
  racer('rachel-g','Rachel G','The Silent Stig','#dc4aa4',[8.5,8.5,8,8.5]),
  racer('rachel-n','Rachel N','The Guardian','#1aa8a7',[7.5,8.5,8,9]),
  racer('jances','Jances','The Professor','#a66cde',[8,9,7.5,8.5]),
  racer('paul-g','Paul G','Sauce Survivor','#dc4b4b',[8.5,7.5,8,8]),
  racer('millie-syaza','Millie & Syaza','The Double Shot','#b87750',[8,8,8.5,9],['Millie','Syaza']),
  racer('stephen','Stephen','The Rust Rocket','#8d53d8',[8,8,7.5,8.5]),
]);
export function racerById(id: string): Racer {
  const found = ROSTER.find(r => r.id === id);
  if (!found) throw new Error('Unknown racer ID: ' + id);
  return found;
}
export function moveSelection(id: string, key: string): string {
  const index = ROSTER.findIndex(r => r.id === id);
  if(index < 0) return ROSTER[0].id;
  let row = Math.floor(index / 4), col = index % 4;
  if(key === 'ArrowLeft') col = (col + 3) % 4;
  if(key === 'ArrowRight') col = (col + 1) % 4;
  if(key === 'ArrowUp') row = (row + 3) % 4;
  if(key === 'ArrowDown') row = (row + 1) % 4;
  if(key === 'Home') return ROSTER[0].id;
  if(key === 'End') return ROSTER[15].id;
  return ROSTER[row * 4 + col].id;
}
