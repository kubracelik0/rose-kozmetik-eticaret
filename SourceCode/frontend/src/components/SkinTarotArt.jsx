import { STAR, around } from './tarotShapes'

// Tarot kartlarının kemerli penceresindeki çizimler (100x124 alan). Ortak dil: ince mürdüm kontur, sınırlı palet, altın ayrıntılar

const C = { plum: '#8A1650', fuchsia: '#E0197A', rose: '#F27DB2', pink: '#F9C9DE', blush: '#FFE9F2', lilac: '#CDB4F0', violet: '#9A78D8', mist: '#EFE6FC', cream: '#FFFDF7', gold: '#E5A93C', sun: '#FBD98A' }

const Star = ({ x, y, size, fill = C.gold }) => <path d={STAR} fill={fill} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} />
const Dots = ({ at, fill = C.gold }) => at.map(([x, y, r = 1]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />)
// Kontur: tüm şekillerde aynı kalınlık
const Ink = ({ children, ...rest }) => <g stroke={C.plum} strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" {...rest}>{children}</g>
const Fade = ({ id, from, to, mid, radial, ...dir }) => {
  const Tag = radial ? 'radialGradient' : 'linearGradient'
  return <Tag id={id} {...dir}><stop offset="0" stopColor={from} />{mid && <stop offset=".55" stopColor={mid} />}<stop offset="1" stopColor={to} /></Tag>
}
const Drop = ({ x, y, s = 1, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-7C2-3 4.5-.5 4.5 2.5a4.5 4.5 0 0 1-9 0C-4.5-.5-2-3 0-7z" fill={fill} stroke={C.plum} strokeWidth={1 / s} strokeLinejoin="round" />
    <path d="M-2.2 2.6c.1 1.2.8 2 1.8 2.3" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
  </g>
)

// Kaktüs çiçeği: iki kat sivri taçyaprak, altın göbek
const Bloom = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ink strokeWidth={1 / s}>
      {around(8, <path d="M0 0C-5-4-4-10 0-14 4-10 5-4 0 0z" fill="url(#dry-petal)" />)}
      <g transform="rotate(22.5)">{around(8, <path d="M0 0C-3-3-2.6-6.5 0-9 2.6-6.5 3-3 0 0z" fill={C.blush} strokeWidth={0.7 / s} />)}</g>
    </Ink>
    <circle r="3" fill={C.gold} /><circle r="1.3" cx="-.5" cy="-.6" fill={C.sun} />
  </g>
)

const Dry = () => (
  <>
    <defs>
      <Fade id="dry-body" from={C.mist} mid={C.lilac} to={C.violet} />
      <Fade id="dry-petal" from={C.rose} to={C.fuchsia} x1="0" y1="0" x2="0" y2="1" />
      <Fade id="dry-sand" from={C.pink} to={C.rose} x1="0" y1="0" x2="0" y2="1" />
    </defs>
    <circle cx="50" cy="62" r="36" fill="none" stroke={C.gold} strokeWidth=".9" strokeDasharray="1 4" strokeLinecap="round" />
    <Ink>
      <path d="M-2 101C18 92 34 94 52 99s36 3 50-4v32H-2z" fill={C.blush} />
      <path d="M39 85h-7a10 10 0 0 1-10-10v-8a4.7 4.7 0 0 1 9.4 0v5.5a3 3 0 0 0 3 3H39z" fill="url(#dry-body)" />
      <path d="M61 78h4.6a3 3 0 0 0 3-3V63a4.7 4.7 0 0 1 9.4 0v14.5a10 10 0 0 1-10 10h-7z" fill="url(#dry-body)" />
      <path d="M38 114V56a12 12 0 0 1 24 0v58z" fill="url(#dry-body)" />
      <path d="M-2 110c20-9 36-8 54-4s34 2 50-3v24H-2z" fill="url(#dry-sand)" />
    </Ink>
    <path d="M45 101V54M50 102V50M55 102V54M26.7 78V67M73.3 80V63" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".75" />
    <path d="M41 62l-1.8-1.2M41 73l-1.8-1.2M41 92l-1.8-1.2M47.5 66l1.4-1.4M47.5 82l1.4-1.4M52.5 74l1.4-1.4M52.5 90l1.4-1.4M59 66l1.8-1.2M59 94l1.8-1.2M24 72l-1.4-1M76 70l1.4-1" stroke={C.plum} strokeWidth=".9" strokeLinecap="round" />
    <path d="M12 113c6-2 11-2.5 17-2M66 114c7 1 13 .5 20-1M40 118c5-.5 9-.5 13 0" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".8" />
    <Bloom x={50} y={42} /><Bloom x={73.3} y={57} s={0.58} />
    <path d="M26.7 63c-4-2-4-6 0-10 4 4 4 8 0 10z" fill={C.rose} stroke={C.plum} strokeWidth="1.1" strokeLinejoin="round" />
    <Drop x={16} y={48} fill={C.lilac} /><Drop x={86} y={86} s={0.8} fill={C.pink} /><Drop x={84} y={41} s={0.65} fill={C.lilac} />
    <Star x={29} y={35} size={9} /><Star x={13} y={84} size={7} />
    <Dots at={[[70, 33, 1.2], [90, 62], [20, 90, 0.9]]} />
  </>
)

const Oily = () => (
  <>
    <defs>
      <Fade id="oily-drop" radial cx=".38" cy=".6" r=".66" from={C.blush} mid={C.rose} to={C.fuchsia} />
      <Fade id="oily-glow" radial from={C.lilac} to="rgba(205,180,240,0)" />
    </defs>
    <circle cx="50" cy="68" r="44" fill="url(#oily-glow)" opacity=".7" />
    <g fill="none" stroke={C.violet} strokeLinecap="round">
      <ellipse cx="50" cy="104" rx="18" ry="4" strokeWidth="1.1" /><ellipse cx="50" cy="105" rx="30" ry="7.5" strokeWidth=".9" opacity=".7" /><ellipse cx="50" cy="106" rx="41" ry="11" strokeWidth=".7" opacity=".45" />
    </g>
    <path d="M50 22C58 41 76 54 76 73a26 26 0 0 1-52 0C24 54 42 41 50 22z" fill="url(#oily-drop)" stroke={C.plum} strokeWidth="1.1" strokeLinejoin="round" />
    <path d="M70 66c3 13-4 25-17 28 9-6 15-15 17-28z" fill={C.plum} opacity=".2" />
    <path d="M47 37C42 47 33 55 30 66" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".9" />
    <circle cx="29.5" cy="73" r="1.7" fill="#fff" opacity=".9" />
    <path d="M36 88c4 4 8 5.5 13 5.5" fill="none" stroke={C.cream} strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
    <Star x={52} y={71} size={31} fill={C.gold} /><Star x={52} y={71} size={25} fill={C.cream} />
    <Star x={64} y={57} size={7} fill={C.cream} /><Star x={41} y={84} size={6} fill={C.cream} />
    <Drop x={18} y={52} s={0.9} fill={C.lilac} /><Drop x={83} y={84} fill={C.lilac} /><Drop x={76} y={36} s={0.7} fill={C.pink} />
    <Star x={28} y={35} size={11} /><Star x={84} y={55} size={9} /><Star x={14} y={82} size={8} />
    <Dots at={[[64, 27, 1.2], [90, 69], [20, 68, 0.9], [37, 25, 0.9]]} />
  </>
)

const RAYS = [15, 40, 65, 90, 115, 140, 165]
const Combination = () => (
  <>
    <defs>
      <Fade id="combo-sun" from={C.sun} to="#FFF1CC" />
      <Fade id="combo-moon" from={C.mist} to={C.violet} />
    </defs>
    <g transform="translate(50 64)">
      {RAYS.map((a, i) => (
        <g key={a}>
          <path transform={`rotate(${-a})`} d={i % 2 ? 'M-4.5-24C-2-29-3-34 0-41 3-34 2-29 4.5-24z' : 'M-3.5-24L0-35 3.5-24z'} fill={i % 2 ? C.gold : C.rose} stroke={C.plum} strokeWidth="1" strokeLinejoin="round" />
          <g transform={`rotate(${a})`}>
            <path d={i % 2 ? 'M0-27V-37' : 'M0-27V-32'} stroke={C.violet} strokeWidth="1.1" strokeLinecap="round" />
            {i % 2 ? <Star x={0} y={-41} size={7} /> : <circle cy="-35" r="1.3" fill={C.rose} />}
          </g>
        </g>
      ))}
      <Ink>
        <path d="M0-24a24 24 0 0 0 0 48z" fill="url(#combo-sun)" />
        <path d="M0-24a24 24 0 0 1 0 48z" fill="url(#combo-moon)" />
      </Ink>
      <path d="M8-22.5C22-14 23 13 8 22.5 26 18 27-17 8-22.5z" fill={C.violet} opacity=".55" />
      <g fill={C.violet} opacity=".5"><circle cx="7" cy="-14" r="2.2" /><circle cx="13" cy="-9" r="1.2" /><circle cx="6" cy="17" r="1.5" /></g>
      <g fill={C.rose} opacity=".55"><circle cx="-13" cy="6" r="3.6" /><circle cx="13" cy="6" r="3.6" /></g>
      <Ink fill="none">
        <path d="M-14-1c2 3 6.5 3 8.5 0M5.5-1c2 3 6.5 3 8.5 0" />
        <path d="M-13 .8l-1.6 1.6M-9.8 1.7v2M-6.6.800l1.4 1.5M13 .8l1.6 1.6M9.8 1.7v2M6.6.800L5.2 2.3" strokeWidth=".8" />
        <path d="M-14-6c2-2 6-2.5 8.5-1M14-6c-2-2-6-2.5-8.5-1M0-5v10c-1 .8-2 .6-2.6.2" strokeWidth=".9" />
      </Ink>
      <path d="M-4.5 11.5C-3 9.8-1.2 9.6 0 10.5 1.2 9.6 3 9.8 4.5 11.5 2.5 14.8-2.5 14.8-4.5 11.5z" fill={C.fuchsia} />
      <path d="M-4 11.6c2.6.8 5.4.8 8 0" fill="none" stroke={C.plum} strokeWidth=".7" strokeLinecap="round" />
      <Star x={-9} y={-14} size={7} fill={C.gold} />
    </g>
    <Star x={22} y={108} size={9} fill={C.rose} /><Star x={78} y={108} size={9} fill={C.rose} /><Star x={50} y={111} size={7} />
    <Dots at={[[36, 111, 1.1], [64, 111, 1.1], [50, 15, 1.2]]} />
  </>
)

const Sensitive = () => (
  <>
    <defs>
      <Fade id="sens-petal" radial gradientUnits="userSpaceOnUse" cx="0" cy="0" r="30" from={C.rose} mid={C.pink} to={C.blush} />
      <Fade id="sens-leaf" from={C.mist} to={C.violet} x1="0" y1="0" x2="1" y2="1" />
    </defs>
    <path d="M50 58C54 78 44 92 49 114M48 97c10 0 21-2 28-9" fill="none" stroke={C.violet} strokeWidth="1.8" strokeLinecap="round" />
    <Ink>
      <path d="M48 101C35 103 24 97 19 86c13-2 25 3 29 15z" fill="url(#sens-leaf)" />
      <path d="M49 111c7-9 17-12 28-9-5 9-17 13-28 9z" fill="url(#sens-leaf)" />
      <g transform="translate(76 89) rotate(24)">
        <path d="M0 0C-8-3-7-12 0-17 7-12 8-3 0 0z" fill={C.pink} /><path d="M0 0C-5-4-3-11 2-15 5-9 4-3 0 0z" fill={C.rose} />
        <path d="M-4.5-3C-3 1 3 1 4.5-3 3 4-3 4-4.5-3z" fill={C.lilac} />
      </g>
    </Ink>
    <path d="M24 88.5c9 2 17 6 23 12M72 103.5c-8 .5-15 3-21 7" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".85" />
    <g transform="translate(50 52)">
      <Ink>
        <g transform="rotate(36)">{around(5, <path d="M0 0C-13-10-9-27 0-35 9-27 13-10 0 0z" fill={C.lilac} />)}</g>
        {around(5, <path d="M0 0C-17-7-17-27-6-31-3-32-1-30 0-28 1-30 3-32 6-31 17-27 17-7 0 0z" fill="url(#sens-petal)" />)}
      </Ink>
      {around(5, <path d="M0-12v-9M-3-11.5c-1.5-3-2.5-5-4-7M3-11.5c1.5-3 2.5-5 4-7" fill="none" stroke={C.fuchsia} strokeWidth=".7" strokeLinecap="round" opacity=".55" />)}
      {around(10, <><path d="M0-3v-6" stroke={C.fuchsia} strokeWidth=".9" /><circle cy="-10" r="1.4" fill={C.gold} /></>)}
      <circle r="4" fill={C.gold} stroke={C.plum} strokeWidth="1" /><circle cx="-1" cy="-1.2" r="1.4" fill={C.sun} />
    </g>
    <Ink fill={C.pink}><path d="M12 68c5-4 9-3 11 1-4 3-8 3-11-1z" /><path d="M82 64c1-5 5-7 9-5 0 5-4 7-9 5z" /></Ink>
    <Star x={16} y={44} size={8} /><Star x={84} y={42} size={8} /><Star x={28} y={110} size={8} />
    <Dots at={[[12, 80], [88, 86, 1.2], [30, 22, 0.9], [71, 23, 1.1]]} />
  </>
)

const Tulip = ({ x, y, turn = 0, s = 1, back, side, front }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <Ink strokeWidth={1.1 / s}>
      <path d="M-9-16C-7-23-3-27 0-31 3-27 7-23 9-16L0-4z" fill={back} />
      <path d="M0 0C-12 1-15-11-11-27-4-23 1-15 1-6z" fill={side} /><path d="M0 0C12 1 15-11 11-27 4-23-1-15-1-6z" fill={side} />
      <path d="M0 0C-8-3-8-14 0-23 8-14 8-3 0 0z" fill={front} />
    </Ink>
    <path d="M0-4v-11M-9-9c-.8-4-.8-8-.2-12M9-9c.8-4 .8-8 .2-12" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".6" />
  </g>
)

const Normal = () => (
  <>
    <defs>
      <Fade id="norm-fuchsia" from={C.rose} to={C.fuchsia} x1="0" y1="0" x2="0" y2="1" />
      <Fade id="norm-pink" from={C.blush} to={C.rose} x1="0" y1="0" x2="0" y2="1" />
      <Fade id="norm-lilac" from={C.mist} to={C.violet} x1="0" y1="0" x2="0" y2="1" />
      <Fade id="norm-paper" from={C.cream} to={C.pink} x1="0" y1="0" x2="0" y2="1" />
    </defs>
    <Ink>
      <path d="M46 84C32 78 20 66 15 49c14 5 27 17 31 35zM54 84c14-6 26-18 31-35-14 5-27 17-31 35z" fill="url(#norm-lilac)" />
      <path d="M44 82C36 66 36 50 40 37c7 12 9 28 4 45zM56 82c8-16 8-32 4-45-7 12-9 28-4 45z" fill={C.lilac} />
    </Ink>
    <path d="M50 62v34M34 69l14 27M66 69L52 96" stroke={C.violet} strokeWidth="2" strokeLinecap="round" />
    <Tulip x={33} y={71} turn={-20} s={0.92} back={C.lilac} side="url(#norm-pink)" front={C.blush} />
    <Tulip x={67} y={71} turn={20} s={0.92} back={C.lilac} side="url(#norm-pink)" front={C.blush} />
    <Tulip x={50} y={62} s={1.08} back={C.pink} side="url(#norm-fuchsia)" front={C.rose} />
    <Ink>
      <path d="M46 97l-9 18c4-1 6-1 8 1 2-2 4-2 5 0 1-2 3-2 5 0 2-2 4-2 8-1l-9-18z" fill={C.pink} />
      <path d="M23 70c8 5 18 4 27 9 9-5 19-4 27-9-5 12-14 21-22 28H45C37 91 28 82 23 70z" fill="url(#norm-paper)" />
      <path d="M50 79c-2 7-3 13-2.5 19M50 79c2 7 3 13 2.5 19M33 75c5 8 9 15 12 22M67 75c-5 8-9 15-12 22" fill="none" strokeWidth=".7" opacity=".55" />
      <path d="M50 98C43 90 33 90 33 97s10 8 17 1zM50 98c7-8 17-8 17-1s-10 8-17 1z" fill={C.fuchsia} />
      <path d="M49 99c-2 6-6 9-11 11M51 99c2 6 6 9 11 11" fill="none" stroke={C.fuchsia} strokeWidth="2.2" />
      <ellipse cx="50" cy="98" rx="3.2" ry="3.6" fill={C.gold} />
    </Ink>
    <path d="M37 95.5c3-1.5 6-1 9 1M63 95.5c-3-1.5-6-1-9 1" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".7" />
    <Star x={24} y={33} size={9} /><Star x={76} y={33} size={9} /><Star x={17} y={92} size={8} /><Star x={83} y={92} size={8} />
    <Dots at={[[50, 22, 1.2], [12, 66], [88, 66], [35, 25, 0.9], [65, 25, 0.9]]} />
  </>
)

const ART = { DRY: Dry, OILY: Oily, COMBINATION: Combination, SENSITIVE: Sensitive, NORMAL: Normal }

export default function SkinTarotArt({ type }) {
  const Art = ART[type]
  return <Art />
}
