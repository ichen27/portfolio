// Only the public calendar is used. Builds run offline from the checked-in snapshot.
import assert from "node:assert/strict";
import fs from "node:fs";
const source = "https://github.com/users/ichen27/contributions";
async function fetchCalendar() {
  const response = await fetch(source);
  if (!response.ok) throw new Error(`GitHub calendar returned HTTP ${response.status}`);
  return response.text();
}
const html = process.argv[2] ? fs.readFileSync(process.argv[2], "utf8") : await fetchCalendar();
const days = [...html.matchAll(/data-date="([\d-]+)"[^>]+id="(contribution-day-component-[\d-]+)" data-level="(\d)"/g)];
const counts = new Map([...html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on/g)]
  .map(([,id,n]) => [id, n==="No" ? 0 : Number(n.replaceAll(",",""))]));
const rows = days.map(([,date,id,level]) => [date,counts.get(id),Number(level)]).sort();
const total = Number(html.match(/>([\d,\s]+)contributions?\s+in the last year/)?.[1].replaceAll(",",""));
assert(rows.length >= 365 && rows.length <= 371);
assert.equal(new Date(rows[0][0]).getUTCDay(), 0, "Calendar must begin on a Sunday");
assert(rows.every(([day, n, level], i) => Number.isInteger(n) && level<=4 && Date.parse(day)===Date.parse(rows[0][0])+i*86400000));
assert.equal(rows.reduce((sum,row)=>sum+row[1],0),total);
const snapshot = { source, start:rows[0][0], end:rows.at(-1)[0], total, days:rows.map(([,count,level])=>[count,level]) };
fs.writeFileSync("lib/activity.json", JSON.stringify(snapshot)+"\n");
console.log(snapshot.start,snapshot.end, total);
