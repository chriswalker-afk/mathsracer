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
  racer('jabrane','Jabrane','The Apex Ace','#ad3652',[8,9.5,8.5,9.5]),
]);
export const ROSTER_COLUMNS = 5;

export function racerById(id: string): Racer {
  const found = ROSTER.find(r => r.id === id);
  if (!found) throw new Error('Unknown racer ID: ' + id);
  return found;
}
export function moveSelection(id: string, key: string): string {
  const index = ROSTER.findIndex(r => r.id === id);
  if (index < 0 || key === 'Home') return ROSTER[0].id;
  if (key === 'End') return ROSTER[ROSTER.length - 1].id;

  const column = index % ROSTER_COLUMNS;
  const row = Math.floor(index / ROSTER_COLUMNS);
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const start = index - column;
    const count = Math.min(ROSTER_COLUMNS, ROSTER.length - start);
    const direction = key === 'ArrowLeft' ? -1 : 1;
    return ROSTER[start + (column + direction + count) % count].id;
  }
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const count = Math.ceil((ROSTER.length - column) / ROSTER_COLUMNS);
    const direction = key === 'ArrowUp' ? -1 : 1;
    const nextRow = (row + direction + count) % count;
    return ROSTER[nextRow * ROSTER_COLUMNS + column].id;
  }
  return id;
}
