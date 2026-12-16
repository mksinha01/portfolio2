// Local coordinates centered on the mascot, with feet at y=49.
export function Hamster({ gear = "" }: { gear?: string }) {
  return <g fill="#ffa348" stroke="#251829" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
    {[-27,27].map(x => <g key={x}>
      <circle cx={x} cy="-30" r="13"/>
      <circle cx={x} cy="-30" r="7" fill="#ff908d" stroke="none"/>
      <ellipse cx={x*.65} cy="45" rx="9" ry="5" fill="#ffb6a1"/>
    </g>)}
    <path d="M-38 -6Q-36 -39 0 -39T38 -6C55 24 29 45 0 45S-55 24-38 -6Z"/>
    <path fill="#fff4df" stroke="none" d="M-39 8Q-37 -2 -20 2Q0 -15 20 2Q37 -2 39 8C40 52 -40 52 -39 8"/>
    {[-1,1].map(d=><g key={d} transform={`scale(${d} 1)`}>
      <ellipse cx="17" cy="-6" rx="4" ry="6" fill="#251829"/>
      <circle cx="16" cy="-8" r="2" fill="white" stroke="none"/>
      <ellipse cx="28" cy="5" rx="6" ry="3.5" fill="#ff9687" stroke="none"/>
      <path d="M0 4Q4 11 8 5" fill="none"/>
      <ellipse cx="21" cy="24" rx="6" ry="8" transform="rotate(35 21 24)" fill="#ffc499"/>
    </g>)}
    <path d="M-3 0H3L0 4Z" fill="#5c2934"/>
    {gear==="VISION" && <g>
      <rect x="-39" y="-21" width="78" height="29" rx="11" fill="#202143"/>
      <path d="M-26 -8h17M9 -8h17" stroke="#77ffef" strokeWidth="6"/>
      <path d="M-30 -15h11M23 -15h6" stroke="white"/>
    </g>}
    {gear==="AVATAR" && <path d="M0 33L-10 23C-15 13 -5 11 0 17C5 11 15 13 10 23Z" fill="#ff508a"/>}
    {gear==="SEARCH" && <g strokeWidth="5"><circle cx="17" cy="-6" r="15" fill="#96eeff66"/><path d="M27 6l13 16"/></g>}
    {gear==="VOICE" && <g strokeWidth="5" fill="none"><path d="M-42 0C-52 -69 52 -69 42 0Q42 15 10 15"/><path d="M-42 -9v14M42 -9v14" strokeWidth="12"/></g>}
  </g>;
}
