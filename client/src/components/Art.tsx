/* Original line art with screentone, drawn in code. Nothing here is taken from any manga. */
import { useId } from 'react'

const INK = '#141414', PAPER = '#fbfbf9'

function Tone({ id, size = 6, dot = 1.3 }: { id: string; size?: number; dot?: number }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={size / 2} cy={size / 2} r={dot} fill={INK} />
    </pattern>
  )
}

/** A quiet late-evening desk, seen from behind the person working. */
export function DeskScene() {
  const id = useId()
  const [sky, soft] = [`${id}sky`, `${id}soft`]
  const code = [[270, 70], [286, 110], [286, 82], [302, 56], [286, 96], [270, 44], [286, 120], [302, 74]]
  return (
    <svg className="art" viewBox="0 0 600 640" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Drawing of a developer working at a desk by a window in the evening">
      <defs><Tone id={sky} /><Tone id={soft} size={8} dot={1} /></defs>
      <rect width="600" height="640" fill={PAPER} />
      <g stroke={INK} strokeWidth="3" fill={PAPER}>
        <rect x="40" y="36" width="520" height="330" fill={`url(#${soft})`} />
        <path d="M40 366V270h60v-40h52v70h40v-108h64v128h36v-64h70v-92h48v120h44v-70h58v96h48v56Z" fill={`url(#${sky})`} />
        <path d="M300 36v330M40 190h520" strokeWidth="6" />
        <circle cx="470" cy="108" r="34" />
      </g>
      <g fill={PAPER}>
        {[[112, 250], [130, 250], [208, 215], [228, 240], [208, 265], [350, 190], [372, 215], [468, 280], [488, 300]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="9" height="11" />)}
      </g>
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill={PAPER}>
        <rect x="200" y="300" width="250" height="165" rx="6" />
        <g strokeWidth="5">{code.map(([x, w], i) => <path className="code" key={i} d={`M${x - 46} ${325 + i * 16}h${w}`} style={{ animationDelay: `${i * 0.25}s` }} />)}</g>
        <path d="M305 465l-8 34h56l-8-34" />
        <path d="M0 500h600v140H0Z" />
        <path d="M0 500h600v22H0Z" fill={`url(#${sky})`} />
        {/* lamp */}
        <path d="M94 500V478h60v22M124 478L84 392l52-74" fill="none" />
        <path d="M122 300l64 8-20 54-58-28Z" fill={INK} />
        {/* mug */}
        <path d="M482 452h46v48h-46ZM528 462q24 4 0 28" />
        <path className="steam" d="M494 440q-10-14 2-28M514 440q-10-14 2-28" fill="none" strokeWidth="2.5" />
        {/* person */}
        <path d="M168 640q4-126 92-152l38-14h54l38 14q88 26 92 152Z" />
        <path d="M168 640q4-126 92-152l18-7q-44 54-38 159Z" fill={`url(#${sky})`} stroke="none" />
        <path d="M296 476v-30h58v30q-29 22-58 0Z" />
        <path d="M262 402q-4-70 62-72 70-2 66 74-2 22-12 36l-6 18-10-12-12 18-12-14-16 16-12-18-18 12-4-20-18 2q-8-20-8-40Z" fill={INK} />
        <path d="M290 362q24-22 58-14M278 390q4-14 14-22" stroke={PAPER} strokeWidth="3" fill="none" />
        <path d="M258 402q-12 2-6 20l12 8M392 402q12 2 6 20l-12 8" />
        {/* chair */}
        <path d="M232 560h186q18 0 18 18v62H214v-62q0-18 18-18Z" fill={INK} />
        <path d="M240 576h170" stroke={PAPER} strokeWidth="3" />
      </g>
    </svg>
  )
}

/** One small illustration per project. */
export function ProjectArt({ slug }: { slug: string }) {
  const id = useId()
  const line = { stroke: INK, strokeWidth: 4, fill: PAPER, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  return (
    <svg className="art" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs><Tone id={id} size={7} /></defs>
      <rect x="-600" width="1600" height="220" fill={PAPER} />
      <rect x="-600" width="1600" height="220" fill={`url(#${id})`} opacity=".28" />
      {slug === 'deepscan' ? (
        <g {...line}>
          <rect x="112" y="24" width="176" height="172" />
          <path d="M160 92q0-48 40-48t40 48q0 52-40 80-40-28-40-80Z" />
          <path d="M175 92h16M209 92h16M200 100v26l-8 2M186 146h28" fill="none" />
          <path d="M96 48V12h36M304 48V12h-36M96 172v36h36M304 172v36h-36" fill="none" />
          <path className="scan" d="M100 70h200" stroke="#1769ff" />
        </g>
      ) : slug === 'ecowatch' ? (
        <g {...line}>
          <path d="M-600 180H0q70-44 150-20t250-22H1000v82H-600Z" />
          <path d="M200 176q-86-22-72-132 100 6 108 80 2 34-36 52Z" />
          <path d="M200 176q-4-62-48-106M178 116l-30 2M188 138l28-24" fill="none" />
          <path d="M292 56q22 20 0 40M308 42q40 34 0 68" fill="none" />
        </g>
      ) : (
        <g {...line}>
          <path d="M70 40h120v140H70ZM210 40h120v140H210Z" />
          <path d="M88 110l14-26 14 52 14-70 14 82 14-52 14 14" fill="none" />
          <path d="M230 80h80M230 102h62M230 124h80M230 146h46" fill="none" />
        </g>
      )}
    </svg>
  )
}
