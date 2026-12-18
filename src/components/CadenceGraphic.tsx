import { VocalLevel } from '../data/moodData';

interface CadenceGraphicProps {
  bpm: number;
  energy: number;
  vocalLevel: VocalLevel;
  genreBpmMin: number;
  genreBpmMax: number;
}

const MIN_BPM = 60;
const MAX_BPM = 170;
const TICKS = [60, 85, 110, 135, 170];

export function CadenceGraphic({
  bpm,
  energy,
  vocalLevel,
  genreBpmMin,
  genreBpmMax,
}: CadenceGraphicProps) {
  const width = 420;
  const height = 84;
  const baselineY = 44;

  // Build a deterministic analog harmonic wave driven by BPM frequency, Energy amplitude, and Vocal harmonic texture
  const points: string[] = [];
  const cycles = 1.6 + ((bpm - MIN_BPM) / (MAX_BPM - MIN_BPM)) * 5.2;
  const amplitude = 6 + (energy / 10) * 20;
  const harmonicWeight = vocalLevel === 0 ? 0.14 : vocalLevel === 1 ? 0.28 : 0.42;

  for (let i = 0; i <= 84; i++) {
    const t = i / 84;
    const x = t * width;
    const envelope = Math.sin(t * Math.PI); // gentle taper at left/right studio bezel edges
    const primaryWave = Math.sin(t * Math.PI * 2 * cycles);
    const overtone = Math.sin(t * Math.PI * 2 * cycles * 2.02) * harmonicWeight;
    const y = baselineY - (primaryWave + overtone) * amplitude * (0.35 + 0.65 * envelope);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const clampPct = (val: number) =>
    Math.max(0, Math.min(1, (val - MIN_BPM) / (MAX_BPM - MIN_BPM)));

  const needleX = clampPct(bpm) * width;
  const bandStartX = clampPct(genreBpmMin) * width;
  const bandEndX = clampPct(genreBpmMax) * width;
  const bandWidth = Math.max(8, bandEndX - bandStartX);

  return (
    <div
      className="rounded-lg bg-[#141311] border border-white/[0.07] px-4 pt-3 pb-2.5"
      aria-label={`Acoustic cadence display set to ${bpm} beats per minute and energy level ${energy} out of 10`}
    >
      <div className="flex items-center justify-between text-[11px] text-[#A69E92] mb-1.5">
        <span>Cadence &amp; Harmonic Profile</span>
        <span className="font-mono-tabular text-[#E69B3A]">{bpm} BPM</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[76px] overflow-visible"
        role="img"
        aria-hidden="true"
      >
        {/* Subtle studio reference grid */}
        <line
          x1={0}
          y1={baselineY}
          x2={width}
          y2={baselineY}
          stroke="rgba(255, 244, 228, 0.08)"
          strokeWidth="1"
        />

        {/* Matched genre BPM target band along the calibrated dial rail */}
        <rect
          x={bandStartX}
          y={66}
          width={bandWidth}
          height={4}
          rx={2}
          fill="rgba(230, 155, 58, 0.32)"
        />

        {/* Harmonic waveform */}
        <polyline
          fill="none"
          stroke="#E69B3A"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(' ')}
        />

        {/* Calibrated dial scale rail */}
        <line
          x1={0}
          y1={68}
          x2={width}
          y2={68}
          stroke="rgba(255, 244, 228, 0.14)"
          strokeWidth="1"
        />

        {TICKS.map((tick) => {
          const tx = clampPct(tick) * width;
          return (
            <g key={tick}>
              <line
                x1={tx}
                y1={64}
                x2={tx}
                y2={72}
                stroke="rgba(255, 244, 228, 0.2)"
                strokeWidth="1"
              />
              <text
                x={tx}
                y={83}
                textAnchor={tick === 60 ? 'start' : tick === 170 ? 'end' : 'middle'}
                fill="#7A7267"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Active BPM needle */}
        <line
          x1={needleX}
          y1={60}
          x2={needleX}
          y2={74}
          stroke="#F5F0E8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
