// Updates popular.json with the most played games. Run every day by .github/workflows/popular.yml
import { readFileSync, writeFileSync } from 'node:fs';

let data;
for (let i = 1; !data; i++) {
  try { data = JSON.parse(await (await fetch(process.env.RANKING_URL)).text()); }
  catch (e) {
    if (i === 3) throw new Error('The Google script did not answer with a game list. Popular keeps yesterday\'s order.');
    await new Promise(r => setTimeout(r, 20000));
  }
}
// The ranking uses the names from the web addresses (stickman-hook); popular.json uses the game ids (game27)
const ids = {};
JSON.parse(readFileSync('games.json', 'utf8')).forEach(g => { ids[g.id] = g.id; ids[g.slug || g.id] = g.id; });
const games = [...new Set(data.games.map(n => ids[n]).filter(Boolean))].slice(0, 24);
if (games.length < 5) { console.log('Only ' + games.length + ' games had players, keeping the old list.'); process.exit(); }
const old = JSON.parse(readFileSync('popular.json', 'utf8'));
if (old.games.join() === games.join()) { console.log('Same order as before.'); process.exit(); }
writeFileSync('popular.json', JSON.stringify({ updated: new Date().toISOString().slice(0, 10), games }, null, 1) + '\n');
console.log('New order: ' + games.join(' '));
