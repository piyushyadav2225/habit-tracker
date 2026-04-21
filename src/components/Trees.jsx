// Returns tree growth stage 0-5 based on streak
export function getTreeStage(streak) {
  if (streak === 0) return 0;
  if (streak <= 2) return 1;
  if (streak <= 5) return 2;
  if (streak <= 10) return 3;
  if (streak <= 20) return 4;
  return 5;
}

export function OakTree({ stage, color }) {
  const h = [0, 40, 70, 100, 130, 160][stage];
  const r = [0, 20, 30, 40, 55, 70][stage];
  const canopyY = 160 - h;
  return (
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {stage > 0 && (
        <>
          {/* trunk */}
          <rect x="73" y={160 - h * 0.6} width="14" height={h * 0.6} rx="4" fill="#8B5E3C" />
          {/* canopy */}
          <ellipse cx="80" cy={canopyY} rx={r} ry={r * 0.8} fill={color} opacity="0.9" />
          {stage >= 3 && <ellipse cx="58" cy={canopyY + 12} rx={r * 0.65} ry={r * 0.55} fill={color} opacity="0.85" />}
          {stage >= 3 && <ellipse cx="102" cy={canopyY + 12} rx={r * 0.65} ry={r * 0.55} fill={color} opacity="0.85" />}
          {stage >= 4 && <ellipse cx="80" cy={canopyY + 20} rx={r * 0.55} ry={r * 0.45} fill={color} opacity="0.8" />}
          {/* highlight */}
          <ellipse cx="72" cy={canopyY - r * 0.3} rx={r * 0.3} ry={r * 0.2} fill="white" opacity="0.15" />
        </>
      )}
      {stage === 0 && (
        <text x="80" y="140" textAnchor="middle" fill="#555" fontSize="13" fontFamily="sans-serif">No streak yet</text>
      )}
      {/* ground */}
      <ellipse cx="80" cy="168" rx="45" ry="6" fill="#c8a96e" opacity="0.4" />
    </svg>
  );
}

export function PineTree({ stage, color }) {
  const h = [0, 50, 80, 110, 140, 165][stage];
  return (
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {stage > 0 && (
        <>
          <rect x="75" y={165 - h * 0.22} width="10" height={h * 0.22} rx="3" fill="#8B5E3C" />
          {[0.9, 0.7, 0.5, 0.35, 0.2].slice(0, stage + 1).map((frac, i) => {
            const w = (stage < 2 ? 36 : 55) * (1 - i * 0.12);
            const y = 165 - h * frac;
            return <polygon key={i} points={`80,${y - h * 0.15} ${80 - w},${y} ${80 + w},${y}`} fill={color} opacity={0.95 - i * 0.08} />;
          })}
        </>
      )}
      {stage === 0 && <text x="80" y="140" textAnchor="middle" fill="#555" fontSize="13" fontFamily="sans-serif">No streak yet</text>}
      <ellipse cx="80" cy="168" rx="45" ry="6" fill="#c8a96e" opacity="0.4" />
    </svg>
  );
}

export function CherryTree({ stage, color }) {
  const h = [0, 35, 60, 90, 115, 140][stage];
  return (
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {stage > 0 && (
        <>
          <rect x="74" y={165 - h * 0.55} width="12" height={h * 0.55} rx="4" fill="#7B3F1F" />
          {stage >= 2 && <line x1="80" y1={165 - h * 0.4} x2="56" y2={165 - h * 0.6} stroke="#7B3F1F" strokeWidth="5" strokeLinecap="round" />}
          {stage >= 2 && <line x1="80" y1={165 - h * 0.35} x2="104" y2={165 - h * 0.55} stroke="#7B3F1F" strokeWidth="5" strokeLinecap="round" />}
          <ellipse cx="80" cy={165 - h} rx={[0,18,28,40,52,62][stage]} ry={[0,12,20,28,36,42][stage]} fill={color} opacity="0.9" />
          {stage >= 3 && <ellipse cx="54" cy={165 - h * 0.78} rx="22" ry="16" fill={color} opacity="0.85" />}
          {stage >= 3 && <ellipse cx="106" cy={165 - h * 0.78} rx="22" ry="16" fill={color} opacity="0.85" />}
          {stage >= 5 && ['65,135', '82,120', '96,140', '58,148', '104,128'].map((pos, i) => (
            <circle key={i} cx={pos.split(',')[0]} cy={pos.split(',')[1]} r="4" fill="#ff6b8a" opacity="0.85" />
          ))}
        </>
      )}
      {stage === 0 && <text x="80" y="140" textAnchor="middle" fill="#555" fontSize="13" fontFamily="sans-serif">No streak yet</text>}
      <ellipse cx="80" cy="168" rx="45" ry="6" fill="#c8a96e" opacity="0.4" />
    </svg>
  );
}

export function BonsaiTree({ stage, color }) {
  const h = [0, 30, 50, 70, 90, 110][stage];
  return (
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {stage > 0 && (
        <>
          {/* pot */}
          <rect x="60" y="158" width="40" height="12" rx="3" fill="#c0874d" />
          <rect x="56" y="155" width="48" height="6" rx="2" fill="#d4a262" />
          {/* trunk */}
          <path d={`M80,155 Q${72 + stage * 2},${155 - h * 0.5} ${70 + stage},${155 - h}`} stroke="#7B3F1F" strokeWidth={6 - stage * 0.5} fill="none" strokeLinecap="round" />
          {stage >= 2 && <path d={`M${70 + stage},${155 - h} Q${50},${155 - h * 0.9} 42,${155 - h * 0.75}`} stroke="#7B3F1F" strokeWidth="4" fill="none" strokeLinecap="round" />}
          {stage >= 3 && <path d={`M${70 + stage},${155 - h} Q${96},${155 - h * 0.85} 108,${155 - h * 0.68}`} stroke="#7B3F1F" strokeWidth="4" fill="none" strokeLinecap="round" />}
          {/* foliage balls */}
          <circle cx={70 + stage} cy={155 - h} r={[0,14,18,22,26,30][stage]} fill={color} opacity="0.9" />
          {stage >= 2 && <circle cx="42" cy={155 - h * 0.72} r={[0,0,12,14,16,18][stage]} fill={color} opacity="0.85" />}
          {stage >= 3 && <circle cx="108" cy={155 - h * 0.65} r={[0,0,0,12,14,16][stage]} fill={color} opacity="0.85" />}
          {stage >= 4 && <circle cx={70 + stage + 10} cy={155 - h * 0.5} r="10" fill={color} opacity="0.8" />}
        </>
      )}
      {stage === 0 && <text x="80" y="140" textAnchor="middle" fill="#555" fontSize="13" fontFamily="sans-serif">No streak yet</text>}
    </svg>
  );
}

export function CactusTree({ stage, color }) {
  const h = [0, 28, 50, 75, 100, 125][stage];
  return (
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {stage > 0 && (
        <>
          {/* pot */}
          <rect x="62" y="158" width="36" height="12" rx="3" fill="#c0874d" />
          <rect x="58" y="155" width="44" height="6" rx="2" fill="#d4a262" />
          {/* main stem */}
          <rect x="74" y={160 - h} width="12" height={h} rx="6" fill={color} />
          {/* arms */}
          {stage >= 3 && (
            <>
              <rect x="58" y={160 - h * 0.65} width="16" height="9" rx="4.5" fill={color} />
              <rect x="58" y={160 - h * 0.65 - 25} width="9" height="27" rx="4.5" fill={color} />
            </>
          )}
          {stage >= 4 && (
            <>
              <rect x="86" y={160 - h * 0.5} width="16" height="9" rx="4.5" fill={color} />
              <rect x="93" y={160 - h * 0.5 - 20} width="9" height="22" rx="4.5" fill={color} />
            </>
          )}
          {/* spines */}
          {stage >= 2 && [0.3, 0.5, 0.7, 0.85].map((f, i) => (
            <g key={i}>
              <line x1="70" y1={160 - h * f} x2="62" y2={160 - h * f - 4} stroke="#aaa" strokeWidth="1.5" />
              <line x1="90" y1={160 - h * f} x2="98" y2={160 - h * f - 4} stroke="#aaa" strokeWidth="1.5" />
            </g>
          ))}
          {/* flower on top */}
          {stage >= 5 && <circle cx="80" cy={160 - h - 7} r="7" fill="#ff6b8a" />}
        </>
      )}
      {stage === 0 && <text x="80" y="140" textAnchor="middle" fill="#555" fontSize="13" fontFamily="sans-serif">No streak yet</text>}
      <ellipse cx="80" cy="168" rx="45" ry="5" fill="#c8a96e" opacity="0.35" />
    </svg>
  );
}

export const TREE_COMPONENTS = {
  oak: OakTree,
  pine: PineTree,
  cherry: CherryTree,
  bonsai: BonsaiTree,
  cactus: CactusTree,
};

export const STAGE_LABELS = ['Seed', 'Sprout', 'Sapling', 'Young', 'Grown', 'Ancient'];
