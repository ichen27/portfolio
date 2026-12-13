const levels = [
  {name:"Easy", done:25, total:60},
  {name:"Medium", done:33, total:155},
  {name:"Hard", done:0, total:35},
];
export function Practice() {
  return <div id="practice" className="practice">
    <div>
      <h3>125 problems solved</h3>
      <p>NeetCode · December 13, 2026</p>
      <a href="https://github.com/ichen27/neetcode-submissions">Python &amp; SQL solutions ↗</a>
    </div>
    <div>
      <strong>NeetCode 250 · {levels.reduce((sum,l)=>sum+l.done,0)} solved</strong>
      {levels.map(({name,done,total})=><div className="progress" key={name}>
        <span>{name}</span><span aria-hidden><i style={{width:done / total * 100 + "%"}} /></span>
        <span>{done} / {total}</span>
      </div>)}
    </div>
  </div>;
}
