const leaves = [
  { x: 36, y: 50, tag: 'CLOUD', name: 'M365 · Intune' },
  { x: 336, y: 50, tag: 'RED', name: 'Cisco R&S' },
  { x: 36, y: 310, tag: 'OPS', name: 'Automatización' },
  { x: 336, y: 310, tag: 'ITSM', name: 'Service Desk' },
];

const paths = [
  'M260 220 H110 V90',
  'M260 220 H410 V90',
  'M260 220 H110 V350',
  'M260 220 H410 V350',
];

export function Topology() {
  return (
    <figure className="topology" aria-labelledby="topo-cap">
      <svg viewBox="0 0 520 440" role="img" aria-labelledby="topo-title topo-desc">
        <title id="topo-title">Mapa de competencias en forma de topología de red</title>
        <desc id="topo-desc">
          Un nodo central, &quot;Erick&quot;, conectado a cuatro nodos: Microsoft 365 e Intune,
          Redes Cisco, Automatización y Service Desk ITIL.
        </desc>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#cfcfcf" strokeWidth=".6" />
          </pattern>
        </defs>
        <rect width="520" height="440" fill="url(#grid)" />
        <g fill="none" stroke="#000" strokeWidth="1.2">
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="topo-packets" fill="#0000ff">
          <circle r="4">
            <animateMotion dur="3.2s" repeatCount="indefinite" path={paths[0]} />
          </circle>
          <circle r="4">
            <animateMotion dur="3.6s" repeatCount="indefinite" path={paths[3]} />
          </circle>
        </g>
        <rect x="200" y="186" width="120" height="68" rx="34" fill="#0000ff" />
        <text x="260" y="226" textAnchor="middle" fill="#fff" className="t-core">
          Erick
        </text>
        {leaves.map((l) => (
          <g key={l.tag}>
            <rect x={l.x} y={l.y} width="148" height="80" rx="24" fill="#fff" stroke="#000" />
            <text x={l.x + 74} y={l.y + 34} textAnchor="middle" className="t-tag">
              {l.tag}
            </text>
            <text x={l.x + 74} y={l.y + 56} textAnchor="middle" className="t-name">
              {l.name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption id="topo-cap" className="label">
        fig. 01 — mapa de competencias
      </figcaption>
    </figure>
  );
}
